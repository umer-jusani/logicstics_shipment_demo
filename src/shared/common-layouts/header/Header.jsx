'use client'
import { MenuIcon, NotificationsIcon } from '@/assests'
import { toggleMenu } from '@/store/reducer'
import { Badge, Button, IconButton, Stack } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import Profile from './Profile'
import { AppBarStyled, ToolbarStyled } from './ui'

const Header = () => {
  // const matches = useMediaQuery(DRAWER_BREAK_POINT);
  const { openMenu } = useSelector((state) => state.appReducer)
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.appReducer)
  const { notificationCount } = useSelector((state) => state.appReducer)

  console.log(user, 'user')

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
          </Stack>
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'center'}
          >
            {user ? (
              <>
                <Profile dropdown={true} />
              </>
            ) : null}
          </Stack>
        </ToolbarStyled>
      </AppBarStyled>
    </>
  )
}

export default Header
