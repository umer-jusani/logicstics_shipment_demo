'use client'
import AuthLogo from '@/shared/components/AuthLogo'
import InputField from '@/shared/form-control/InputField'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import { yupResolver } from '@hookform/resolvers/yup'
import { Password } from '@mui/icons-material'
import {
  Box,
  Checkbox,
  Container,
  FormControlLabel,
  Stack,
  Typography
} from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'


const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm()

  async function handleLogin() {
    // console.log("executed")
    try {
      setLoading(true);

      const { data } = await ApiManager({
        path: 'login',
        method: 'post',
        params: { email: "admin@yopmail.com", password: "admin123" },
      })

      console.log(data, "data")

    } catch (error) {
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
          {/* <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <FormControlLabel
              control={<Checkbox sx={{ color: 'text.primary' }} />}
              label="Remember Me"
            />
          </Box> */}
          <UIButton width={"100%"} type="submit">
            Login
          </UIButton>
        </Box>
      </Stack>
    </Container>
  )
}

export default LoginPage
