// Chat.jsx
'use client'
import { Box, Container, Grid, Stack } from '@mui/material'
import ChatBox from './components/ChatBox'
import SearchBox from './components/SearchBox'
import UserList from './components/UserList'
import ChatDrawer from './components/ChatDrawer'
import { ChatProvider } from './components/ChatContext'
import BackButton from '@/shared/pure-components/back-button/BackButton'

const Chat = ({ archived = false }) => {
  return (
    <ChatProvider archived={archived}>
      <Container
        maxWidth="xl"
        sx={{
          position: 'relative',
          height: 'calc(100vh - 20vh)',
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        {/* <BackButton /> */}
        <Box sx={{ height: '100%' }}>
          <Grid container columnSpacing={2} sx={{ height: 1 }}>
            <Grid
              container
              direction={'row'}
              item
              md={5}
              sx={{
                height: 1,
                display: { xs: 'none', md: 'flex' },
              }}
            >
              <Stack sx={{ height: 1, width: 1 }} spacing={1}>
                <Box sx={{ height: { md: 'calc(100% - 90%)' }, width: 1 }}>
                  <SearchBox />
                </Box>
                <UserList />
              </Stack>
            </Grid>

            <ChatDrawer>
              <Stack sx={{ height: 1, width: 1 }} spacing={1}>
                <Box sx={{ width: 1 }}>
                  <SearchBox />
                </Box>
                <UserList />
              </Stack>
            </ChatDrawer>

            <Grid item md={7} xs={12} sx={{ height: 1 }}>
              <ChatBox />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </ChatProvider>
  )
}

export default Chat
