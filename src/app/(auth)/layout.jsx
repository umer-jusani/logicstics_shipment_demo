'use client'
import { Box, Container, Grid2, Stack } from '@mui/material'
import AuthImage from '@/assests/images/AuthImage.svg'
import { usePathname } from 'next/navigation'
import { use, useEffect, useState } from 'react'

const AuthLayout = ({ children }) => {
  

  return (
    <Grid2 container minHeight={'100vh'} justifyContent={"center"} border={"2px solid black"} >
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
    </Grid2>
  )
}

export default AuthLayout
