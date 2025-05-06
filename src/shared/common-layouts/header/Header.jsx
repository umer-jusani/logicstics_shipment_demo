'use client'
import { NotificationsIcon, SearchIcon, MenuIcon } from '@/assests'
import InputField from '@/shared/form-control/InputField'
import { Badge, Box, Button, IconButton, Stack } from '@mui/material'
import Profile from './Profile'
import { AppBarStyled, ToolbarStyled } from './ui'
import { useDispatch, useSelector } from 'react-redux'
import { toggleMenu } from '@/store/reducer'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import useNotifications from '@/shared/custom-hooks/useNotification'
const Header = () => {
  // const matches = useMediaQuery(DRAWER_BREAK_POINT);
  const { openMenu } = useSelector((state) => state.appReducer)
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.appReducer)
  const { notificationCount } = useSelector((state) => state.appReducer)

  const router = useRouter()

  return (
    <>
      <AppBarStyled
        position="sticky"
        sx={{ backgroundColor: 'background.default', py: 1 }}
        elevation={1}
      >
        <ToolbarStyled>
          <Stack maxWidth={440} spacing={1} direction="row" alignItems="center">
            <MenuIcon
              color="primary"
              sx={{
                fontSize: '30px',
                display: { xs: 'block', md: 'none' },
                fontWeight: 'bolder',
                cursor: 'pointer',
              }}
              onClick={() => dispatch(toggleMenu(!openMenu))}
            />
            {/* <InputField
              label="Search Here...."
              fullWidth={false}
              size="small"
              icon={<SearchIcon sx={{ color: 'text.primary' }} />}
              sx={{ display: { sm: 'block', xs: 'none' } }}
            /> */}
          </Stack>
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            {user ? (
              <>
                <IconButton
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minWidth: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    transition: '0.2s',
                    '&:hover': {
                      bgcolor: 'grey.100',
                    },
                    '&:active': {
                      bgcolor: 'grey.200',
                    },
                  }}
                  onClick={() =>
                    router.push(
                      `/${
                        user.role == 'admin' || user.role == 'super_admin'
                          ? 'admin'
                          : user.role
                      }/notifications`
                    )
                  }
                >
                  <Badge
                    badgeContent={
                      notificationCount > 9 ? '9+' : notificationCount
                    }
                    color="primary"
                    sx={{
                      '& .MuiBadge-badge': {
                        right: 0,
                        top: 2,
                        // border: '1px solid #fff',
                        padding: '0 4px',
                      },
                    }}
                  >
                    <NotificationsIcon />
                  </Badge>
                </IconButton>
                <Profile dropdown={true} />
              </>
            ) : (
              <Stack direction={'row'} spacing={2}>
                <Button
                  variant="contained"
                  onClick={() => router.push('/login')}
                  color="primary"
                >
                  Login
                </Button>
                <Button
                  variant="contained"
                  onClick={() => router.push('/signup')}
                  color="primary"
                >
                  Signup
                </Button>
              </Stack>
            )}
          </Stack>
        </ToolbarStyled>
      </AppBarStyled>
    </>
  )
}

export default Header
