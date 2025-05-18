'use client'
import AuthLogo from '@/shared/components/AuthLogo'
import { useToast } from '@/shared/context/ToastContext'
import InputField from '@/shared/form-control/InputField'
import { setCookie } from '@/shared/helper/Cookies'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import { setUser } from '@/store/reducer'
import { Box, Container, Stack, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { userSchema } from '../../../shared/schemas/userSchema'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

//login userSchema
const loginSchema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().required('Password is required'),
})

const LoginPage = () => {
  const [loading, setLoading] = useState(false)
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const router = useRouter()
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginSchema),
  })

  async function handleLogin(data) {
    try {
      setLoading(true)

      const { data: responsedata } = await ApiManager({
        path: 'login',
        method: 'post',
        params: data,
      })

      await setCookie(
        process.env.NEXT_PUBLIC_ACCESS_TOKEN,
        JSON.stringify({
          token: responsedata.token,
          user: responsedata.user,
        })
      )
      localStorage.setItem(
        process.env.NEXT_PUBLIC_ACCESS_TOKEN,
        responsedata.token
      )
      showToast('Login Successfully', 'success')
      dispatch(setUser(responsedata?.user))
      router.push(`/`)
    } catch (error) {
      showToast('Invalid Email or Password', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container maxWidth="xs">
      <AuthLogo />
      <Stack>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems={'center'}
        >
          <Typography variant="h4" mb={2} fontWeight={'bold'}>
            Login
          </Typography>
        </Stack>
        <Box component="form" onSubmit={handleSubmit(handleLogin)}>
          <InputField
            control={control}
            fullWidth
            label="Email Address"
            variant="outlined"
            margin="normal"
            name="email"
          />
          <InputField
            control={control}
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            name="password"
          />
          <UIButton isLoading={loading} width={'100%'} type="submit">
            Login
          </UIButton>
        </Box>
      </Stack>
    </Container>
  )
}

export default LoginPage
