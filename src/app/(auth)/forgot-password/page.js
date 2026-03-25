'use client'
import AuthLogo from '@/shared/components/AuthLogo'
import { Button, Container, Stack, Typography } from '@mui/material'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch } from 'react-redux'
import { useToast } from '@/shared/context/ToastContext'
import { useRouter } from 'next/navigation'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import InputField from '@/shared/form-control/InputField'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import { FLOW_SPACER } from '@/shared/constant/constant'

const forgotPasswordSchema = yup.object().shape({
  email: yup.string().email('Invalid email').required('Email is required'),
})

const ForgotPassword = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      email: '',
    },
    resolver: yupResolver(forgotPasswordSchema),
  })
  const { showToast } = useToast()
  const dispatch = useDispatch()
  const router = useRouter()
  const onSubmit = async (formData) => {
    // Demo mode: bypass backend reset and go back to login.
    showToast('Password reset code sent (demo).', 'success')
    localStorage.setItem('email', formData.email)
    localStorage.setItem('time', Date.now())
    router.push('/login')
  }
  return (
    <Container maxWidth="xs">
      <Stack ml={-1.7} mb={2}>
        <BackButton />
      </Stack>
      <AuthLogo />
      <Stack
        display={'inline-block'}
        spacing={4}
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        width={"100%"}
      >
        <Stack alignItems={"center"} width={"100%"}  spacing={0.5}>
          <Typography variant="h4" fontWeight="bold">
            Forgot Password
          </Typography>
          <Typography variant="caption">
            Use the email you used to create your account before.
          </Typography>
        </Stack>

        <InputField
          fullWidth
          label="Email Address"
          variant="outlined"
          name="email"
          control={control}
        />

        <Button fullWidth variant="contained" type="submit">
          Send Code
        </Button>
      </Stack>
    </Container>
  )
}

export default ForgotPassword
