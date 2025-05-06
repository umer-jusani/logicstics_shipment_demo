import { Box, Stack } from '@mui/material'
import { forwardRef } from 'react'

// MessagesContainer Component
const MessagesContainer = forwardRef(function MessagesContainer(
  { children },
  ref
) {
  return (
    <Box
      sx={{
        position: 'relative',
        height: 1,
        overflow: 'auto',
        backgroundColor: 'background.default',
      }}
    >
      <Stack
        ref={ref}
        id="scrollableDiv"
        sx={{
          px: 2,
          py: 2,
          flexDirection: 'column-reverse',
          overflow: 'auto',
          height: 1,
          scrollBehavior: 'smooth',
          '::-webkit-scrollbar': { width: '0.4em' },
          '::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,.1)',
            borderRadius: '10px',
          },
        }}
      >
        {children}
      </Stack>
    </Box>
  )
})

export default MessagesContainer
