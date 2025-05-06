import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ApiManager from '@/shared/hoc/useApiManager'
import {
  setNotifications,
  appendNotifications,
  setNotificationsLoading,
  setNotificationsPage,
  setNotificationsHasMore,
  setNotificationCount,
} from '@/store/reducer'
import {
  getToken,
  messaging,
  onMessage,
} from '@/firebase-config/firebase-config'
import { getCookies } from '../helper/Cookies'

const useNotifications = (fetchOnMount = true) => {
  const dispatch = useDispatch()
  const {
    notifications,
    notificationsLoading: loading,
    notificationsPage: page,
    notificationsHasMore: hasMore,
    notificationCount,
  } = useSelector((state) => state.appReducer)

  // Fetch notifications from API
  const getNotifications = useCallback(async (pageNum = 1, isLoad = true) => {
    try {
      let { token } = await getCookies()
      if (!token) return
      if (isLoad) {
        dispatch(setNotificationsLoading(true))
      }
      const { data } = await ApiManager({
        path: `notifications?page=${pageNum}&per_page=10`,
        method: 'get',
      })

      const response = data?.response
      if (response) {
        const all = response.details || []
        console.log(all)
        const read = all.filter((item) => item.is_read)
        const unread = all.filter((item) => !item.is_read)

        if (pageNum === 1) {
          dispatch(setNotifications({ all, read, unread }))
        } else {
          dispatch(appendNotifications({ all, read, unread }))
        }

        dispatch(setNotificationsHasMore(response.details.length === 10))
      }
    } catch (error) {
      console.error('Error fetching notifications:', error)
    } finally {
      dispatch(setNotificationsLoading(false))
    }
  }, [])

  // Fetch unread notification count
  const getNotificationCount = useCallback(async () => {
    try {
      let { token } = await getCookies()
      if (!token) return
      const { data } = await ApiManager({
        path: 'notifications/unread-notification-count',
        method: 'get',
      })
      dispatch(
        setNotificationCount(
          data?.response?.details?.total_unread_notifications || 0
        )
      )
    } catch (error) {
      console.error('Error fetching notification count:', error)
    }
  }, [])

  // Load more notifications
  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      const nextPage = page + 1
      dispatch(setNotificationsPage(nextPage))
      getNotifications(nextPage)
    }
  }, [dispatch, getNotifications, loading, hasMore, page])

  // Mark all notifications as read
  const markAllAsRead = useCallback(async (toggleLoader = () => {}) => {
    // toggleLoader(true);
    try {
      await ApiManager({
        path: 'notifications/mark-all-as-read',
        method: 'patch',
      })
      await getNotifications(1)
      await getNotificationCount()
    } catch (error) {
      console.error('Error marking all as read:', error)
    } finally {
      // toggleLoader(false);
    }
  }, [])

  // Mark a single notification as read
  const handleNotificationClick = useCallback(async (id) => {
    try {
      await ApiManager({
        path: `notifications/mark-as-read/${id}`,
        method: 'patch',
      })
      await getNotifications(page, false)
      await getNotificationCount()
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }, [])

  const requestNotificationPermission = useCallback(async () => {
    if (!messaging) return

    try {
      // Request notification permission
      const permission = await Notification.requestPermission()
      if (permission !== 'granted') {
        console.warn('Notification permission denied.')
        return
      }

      console.log('Notification permission granted.')

      // Register service worker if not already registered
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.getRegistration()
        if (!registration) {
          try {
            const reg = await navigator.serviceWorker.register(
              '/firebase-messaging-sw.js'
            )
            console.log('Service Worker registered with scope:', reg.scope)
          } catch (error) {
            console.error('Service Worker registration failed:', error)
          }
        } else {
          console.log('Service Worker already registered:', registration.scope)
        }
      }

      // Get existing token from local storage
      let token = localStorage.getItem('fcm_token')

      if (!token) {
        try {
          token = await getToken(messaging, {
            vapidKey:
              'BPzFPmpPLgVE0UcvJrJZ3mXMt58E0H8FAQbzW0he1UiYWuA42pYZaUNVff3VEvpxI-kwlrkbrLQLWO7QGx-sy8I',
          })

          if (!token) {
            console.warn('Failed to get FCM token.')
            return
          }
          // Send token to the backend API
          try {
            const payload = { device_token: token }
            const { data } = await ApiManager({
              path: 'users/add-device-token',
              method: 'post',
              params: payload,
            })
            console.log('Device token added:', data)
            console.log('Using FCM Token:', token)
            localStorage.setItem('fcm_token', token)
          } catch (error) {
            console.error('Error sending device token to API:', error)
          }
        } catch (error) {
          console.error('Error retrieving FCM token:', error)
        }
      }
    } catch (error) {
      console.error('Error requesting notification permission:', error)
    }
  }, [])

  useEffect(() => {
    if (!fetchOnMount) return
    getNotifications(1)
    getNotificationCount()
  }, [fetchOnMount, getNotifications, getNotificationCount])

  return {
    notifications,
    loading,
    page,
    hasMore,
    notificationCount,
    getNotifications,
    loadMore,
    markAllAsRead,
    getNotificationCount,
    handleNotificationClick,
    requestNotificationPermission,
  }
}

export default useNotifications
