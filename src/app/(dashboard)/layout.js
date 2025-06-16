import Header from '@/shared/common-layouts/header/Header'
import { Container, Stack } from '@mui/material'
import React from 'react'
import { sideBarRoutes } from '../routes'
import Drawer from '@/shared/common-layouts/sidebar/Drawer'
import { GlobalUIContext } from '@/shared/centralizeManagement/context/GlobalUIContext'

const DashboardLayout = ({ children }) => {
  return (
    <>
      <Drawer routes={sideBarRoutes?.super_admin} />
      <Stack
        sx={{
          width: { md: 'calc(100% - 220px)', lg: 'calc(100% - 260px)' },
          ml: { md: '220px', lg: '260px' },
        }}
      >
        <Header />
        <Container maxWidth="xl" sx={{ py: { md: 4, sm: 3, xs: 2 }, position: "relative", minHeight: "calc(100vh - 20vh)" }}>
          <GlobalUIContext>
            {children}
          </GlobalUIContext>
        </Container>
      </Stack>
    </>
  )
}

export default DashboardLayout
