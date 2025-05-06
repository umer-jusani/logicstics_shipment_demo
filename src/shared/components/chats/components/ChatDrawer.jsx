// ChatDrawer.jsx
'use client'
import { Box, Button, Drawer, Toolbar } from '@mui/material'
import { useChatContext } from './ChatContext'

const ChatDrawer = ({ children }) => {
  const { open, setOpen } = useChatContext()

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      sx={{
        display: { xs: 'block', md: 'none' },
        '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 320 },
      }}
    >
      <Toolbar sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Button onClick={() => setOpen(false)}>Close</Button>
      </Toolbar>
      <Box sx={{ p: 2 }}>{children}</Box>
    </Drawer>
  )
}

export default ChatDrawer
