'use client'
import { Box, Container, Grid2, Stack } from '@mui/material'
import AuthImage from '@/assests/images/AuthImage.svg'
import { usePathname } from 'next/navigation'
import { use, useEffect, useState } from 'react'

const AuthLayout = ({ children }) => {
  const [shouldShowImage, setShouldShowImage] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const terms = pathname.includes('terms')

    if (terms) {
      setShouldShowImage(true)
    } else {
      setShouldShowImage(false)
    }
  }, [pathname])

  return (
    <Grid2 container minHeight={'100vh'} justifyContent={"center"} bgcolor={ shouldShowImage ? "white" : ""} border={"2px solid black"} >
      {shouldShowImage ? (
        <Grid2 mt={10}>
          <Container
            maxWidth={'xl'}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              // height: '70vh', //  remove this on signup screen
              paddingBottom: '40px', // add this on signup
            }}
          >
            <Stack>{children}</Stack>
          </Container>
        </Grid2>
      ) : (
        <Grid2 size={{ xs: 12, md: 6, lg: 5 }}>
          <Container
            maxWidth={'xl'}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100vh',  
              paddingBottom: '40px',
            }}
          >
            <Stack width={"100%"} >{children}</Stack>
          </Container>
        </Grid2>
      )}
    </Grid2>
  )
}

export default AuthLayout
