'use client'
import React, { Suspense, useEffect, useState } from 'react'
import { Provider, useDispatch } from 'react-redux'
import UIThemeProvider from '../theme/ThemeProvider'
import store from '@/store/store'
import SessionProvider from '../sessionProvider/SessionProvider'
import { ToastProvider } from '@/shared/context/ToastContext'
import { CircularProgress, Dialog, Stack, Typography } from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { DialogProvider } from '@/shared/context/DialogContext'
import SocketProvider from '@/shared/context/socket/SocketProvider'
import ForegroundHandler from '@/shared/custom-hooks/ForegroundHandler'
import { SnackbarProvider } from 'notistack'

const AppProvider = ({ children }) => {
  const [mount, setMount] = useState(false)
 
  useEffect(() => {
    setMount(true)
  }, [])

  if (!mount) {
    return null
  }

  return (
    <SnackbarProvider maxSnack={3}>
      <DialogProvider>
        <ToastProvider>
          <UIThemeProvider>
            <Provider store={store}>
              <SocketProvider>
                <SessionProvider>
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <ForegroundHandler />
                    <Suspense>
                      <>{children}</>
                    </Suspense>
                  </LocalizationProvider>
                </SessionProvider>
              </SocketProvider>
            </Provider>
          </UIThemeProvider>
        </ToastProvider>
      </DialogProvider>
    </SnackbarProvider>
  )
}

export default AppProvider
