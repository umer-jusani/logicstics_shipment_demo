'use client'
import AuthLogo from '@/shared/components/AuthLogo'
import UiButton from '@/shared/components/UiButton'
import InputField from '@/shared/form-control/InputField'
import {
  Box,
  Checkbox,
  Container,
  FormControlLabel,
  Stack,
  Typography
} from '@mui/material'


const LoginPage = () => {
   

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
          >
            Create an Account
          </Typography>
        </Stack>
        <Box component="form">
          <InputField
            fullWidth
            label="Email Address"
            variant="outlined"
            margin="normal"
            name="email"
          />
          <InputField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            name="password"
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
            >
              Forgot Password?
            </Typography>
          </Box>
          <UiButton
            text="Login"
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
