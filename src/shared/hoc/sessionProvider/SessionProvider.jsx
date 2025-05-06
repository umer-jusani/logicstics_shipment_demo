import { UIProvider } from '@/shared/centralizeManagement/UIManager'
import { useToast } from '@/shared/context/ToastContext'
import { getCookies, removeCookie, setCookie } from '@/shared/helper/Cookies'
import { setMapLoaded, setUser } from '@/store/reducer'
import { Stack } from '@mui/material'
import { usePathname, useRouter } from 'next/navigation'
import { useContext, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import ApiManager from '../useApiManager'
import { SocketContext } from '@/shared/context/socket/SocketProvider'
import useNotifications from '@/shared/custom-hooks/useNotification'
import RatingModal from '@/shared/components/RatingModal'
import { useJsApiLoader } from '@react-google-maps/api'

const SessionProvider = ({ children }) => {
  const { user, ratingModal } = useSelector((state) => state.appReducer)
  const router = useRouter()
  const searchParams = usePathname()
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const [loading, setLoading] = useState(true)
  const { connectSocket, connected } = useContext(SocketContext)
  const { requestNotificationPermission, getNotificationCount } =
    useNotifications(false)
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_MAP_API_KEY,
    libraries: ['places', 'maps'], // Include the necessary libraries
  })

  useEffect(() => {
    ;(async () => {
      if (user?.id) {
        await getNotificationCount()
      }
    })()
  }, [user])

  useEffect(() => {
    if (isLoaded) {
      dispatch(setMapLoaded(true))
    }
  }, [isLoaded])

  useEffect(() => {
    const handleMessage = (event) => {
      if (event.data.action === 'redirect') {
        window.location.href = event.data.url
      }
    }

    navigator.serviceWorker.addEventListener('message', handleMessage)

    // Cleanup when the component unmounts
    return () => {
      navigator.serviceWorker.removeEventListener('message', handleMessage)
    }
  }, [])

  useEffect(() => {
    ;(async () => {
      let { token } = await getCookies()
      try {
        if (token) {
          const { data } = await ApiManager({
            path: 'auth/me',
            method: 'get',
          })
          dispatch(setUser({ ...data?.response?.details }))
          await requestNotificationPermission()
          await setCookie(
            process.env.NEXT_PUBLIC_ACCESS_TOKEN,
            JSON.stringify({ token, user: data?.response?.details })
          )
          localStorage.setItem(process.env.NEXT_PUBLIC_ACCESS_TOKEN, token)
        }
        if (!connected) {
          console.log('connecting to socket')
          connectSocket()
        }
      } catch (error) {
        showToast(
          error?.response?.data?.message ||
            error?.message ||
            'Something went wrong',
          'error'
        )
        if (error?.status === 401) {
          removeCookie(process.env.NEXT_PUBLIC_ACCESS_TOKEN)
          localStorage.clear()
          router.push('/login')
        }
      } finally {
        setLoading(false)
      }
    })()
  }, [])
  return (
    <UIProvider>
      {loading ? (
        <SplashScreen />
      ) : (
        <>
          {children}
          <RatingModal
            openRatingModal={ratingModal?.status}
            rating={ratingModal?.rating}
          />
        </>
      )}
    </UIProvider>
  )
}

export default SessionProvider

export function SplashScreen() {
  return (
    <Stack
      width={'100%'}
      height={'100vh'}
      justifyContent={'center'}
      alignItems={'center'}
      direction={'row'}
      gap={1}
    >
      <span className="loader"></span>
    </Stack>
  )
}
