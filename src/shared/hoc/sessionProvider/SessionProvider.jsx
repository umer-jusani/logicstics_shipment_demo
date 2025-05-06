import { UIProvider } from '@/shared/centralizeManagement/UIManager'
import { Stack } from '@mui/material'

const SessionProvider = ({ children }) => {
  return (
    <UIProvider>
      {/* <SplashScreen /> */}
      {children}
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
