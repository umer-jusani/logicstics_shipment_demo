// public/firebase-messaging-sw.js
importScripts(
  'https://www.gstatic.com/firebasejs/10.8.1/firebase-app-compat.js'
)
importScripts(
  'https://www.gstatic.com/firebasejs/10.8.1/firebase-messaging-compat.js'
)

const firebaseConfig = {
  apiKey: 'AIzaSyAZIQ7b2ppF2HlwU7gOcq3-4o9vQivgsj8',
  authDomain: 'tender-word.firebaseapp.com',
  projectId: 'tender-word',
  storageBucket: 'tender-word.firebasestorage.app',
  messagingSenderId: '844117130134',
  appId: '1:844117130134:web:b627289b77e624e78f7bb7',
  measurementId: 'G-XLCDWH7K72',
}

// Initialize Firebase
firebase.initializeApp(firebaseConfig)
const messaging = firebase.messaging()

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('Background Notification:', payload)

  const notificationTitle = payload.data?.title || 'New Message'
  const notificationOptions = {
    body: payload.data?.body || 'You have a new notification',
    // icon: payload.data?.icon || '/next.svg',
    data: {
      user_role: payload.data?.user_role,
      entity_type: payload.data?.entity_type,
      entity_id: payload.data?.entity_id,
    },
  }

  self.registration.showNotification(notificationTitle, notificationOptions)
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  console.log('Notification Click Event:', event)

  const webUrl = 'https://staging.panel.tenderword.com' // Update this in production!
  let {
    entity_type: entityType,
    entity_id: entityId,
    user_role: userRole,
  } = event.notification?.data || {}

  if (!entityType || !entityId || !userRole) {
    console.error('Missing notification data:', {
      entityType,
      entityId,
      userRole,
    })
    return
  }

  if (userRole === 'super_admin' || userRole === 'admin') {
    userRole = 'admin'
  }

  let urlPath = ''

  if (entityType === 'tender') {
    urlPath = `tenders/${entityId}`
  } else if (entityType === 'chat') {
    urlPath = `chats?id=${entityId}`
  } else if (entityType === 'bid') {
    urlPath = `bids/${entityId}`
  } else if (entityType === 'transaction') {
    urlPath = `spending` // no entityId for transaction
  }

  const fullRedirectUrl = `/${userRole}/${urlPath}`
  console.log('Redirect URL:', fullRedirectUrl)

  const promiseChain = clients
    .matchAll({ type: 'window', includeUncontrolled: true })
    .then((windowClients) => {
      for (let client of windowClients) {
        if (client.url.includes(webUrl)) {
          client.focus()
          client.postMessage({
            action: 'redirect',
            url: fullRedirectUrl,
          })
          return
        }
      }
      return clients.openWindow(fullRedirectUrl)
    })
    .catch((error) => {
      console.error('Error handling notification click:', error)
      return clients.openWindow(fullRedirectUrl)
    })

  event.waitUntil(promiseChain)
})
