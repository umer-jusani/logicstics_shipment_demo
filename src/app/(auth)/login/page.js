'use client'
import AuthLogo from '@/shared/components/AuthLogo'
import UiButton from '@/shared/components/UiButton'
import { useToast } from '@/shared/context/ToastContext'
import useNotifications from '@/shared/custom-hooks/useNotification'
import InputField from '@/shared/form-control/InputField'
import { setCookie } from '@/shared/helper/Cookies'
import ApiManager from '@/shared/hoc/useApiManager'
import { setUser } from '@/store/reducer'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  Box,
  Checkbox,
  Container,
  FormControlLabel,
  Stack,
  Typography
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import * as yup from 'yup'
const loginSchema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup
    .string()
    .required('Password is required'),
})

const LoginPage = () => {
  const { requestNotificationPermission } = useNotifications(false)
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const { showToast } = useToast()
  const dispatch = useDispatch()
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver: yupResolver(loginSchema),
  })
  const onSubmit = async (formData) => {
    setIsLoading(true)
    const payload = {
      ...formData,
      roles: ['admin', 'organization', 'transporter', 'super_admin'],
    }
    try {
      const { data } = await ApiManager({
        path: 'auth/login',
        method: 'post',
        params: payload,
      })

      await setCookie(
        process.env.NEXT_PUBLIC_ACCESS_TOKEN,
        JSON.stringify({
          token: data.response.extra.access_token,
          user: data.response.details,
        })
      )
      localStorage.setItem(
        process.env.NEXT_PUBLIC_ACCESS_TOKEN,
        data.response.extra.access_token
      )
      showToast(data.message, 'success')
      dispatch(setUser(data.response.details))
      await requestNotificationPermission()
      router.push(`/`)
    } catch (error) {
      showToast(
        error?.response?.data?.message ||
          error?.message ||
          'Something went wrong',
        'error'
      )
    } finally {
      setIsLoading(false)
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
          <Typography
            variant="body2"
            mb={2}
            fontWeight={'medium'}
            color="primary.main"
            sx={{ cursor: 'pointer' }}
            onClick={() => router.push('/signup')}
          >
            Create an Account
          </Typography>
        </Stack>
        <Box component="form" onSubmit={handleSubmit(onSubmit)}>
          <InputField
            fullWidth
            label="Email Address"
            variant="outlined"
            margin="normal"
            name="email"
            control={control}
          />
          <InputField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            name="password"
            control={control}
          />
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <FormControlLabel
              control={<Checkbox sx={{ color: 'text.primary' }} />}
              label="Remember Me"
            />
            <Typography
              variant="body2"
              fontWeight={'medium'}
              color="primary.main"
              sx={{ cursor: 'pointer' }}
              onClick={() => router.push('/forgot-password')}
            >
              Forgot Password?
            </Typography>
          </Box>
          {/* <Button
            fullWidth
            variant="contained"
            startIcon={isLoading ? <CircularProgress size={20} /> : null}
            type="submit"
            disabled={isLoading}
          >
            Login
          </Button> */}
          <UiButton
            text="Login"
            isLoading={isLoading}
            type="submit"
            fullWidth
            variant="contained"
          />
        </Box>
      </Stack>
    </Container>
  )
}

export default LoginPage
