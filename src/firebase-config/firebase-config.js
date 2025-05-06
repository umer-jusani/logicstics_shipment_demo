// src/firebase-config/firebase-config.js
import { initializeApp } from 'firebase/app'
import { getMessaging, getToken, onMessage } from 'firebase/messaging'

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyAZIQ7b2ppF2HlwU7gOcq3-4o9vQivgsj8',
  authDomain: 'tender-word.firebaseapp.com',
  projectId: 'tender-word',
  storageBucket: 'tender-word.firebasestorage.app',
  messagingSenderId: '844117130134',
  appId: '1:844117130134:web:b627289b77e624e78f7bb7',
  measurementId: 'G-XLCDWH7K72',
}

// Initialize Firebase app (this is safe on both server and client)
const app = initializeApp(firebaseConfig)

// Only initialize messaging on the client side
let messaging
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  messaging = getMessaging(app)
}

export { messaging, getToken, onMessage }
