import { AddIcon, NotificationsIcon, NoTransactionFound } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import UIButton from '@/shared/pure-components/button/button'
import { Avatar, Badge, Box, Stack, Typography } from '@mui/material'
import Image from 'next/image'
import React from 'react'
import Utils from '@/utils/utils'
import Link from 'next/link'

const ChatsPage = () => {
  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Heading */}
      <Typography variant="h4" fontWeight={'bold'}>
        Chats
      </Typography>
      <SectionWrapper padding={'2rem 0'}>
        <Stack data-role="header" width={'100%'}>
          <UIButton sx={{ marginLeft: 'auto' }} startIcon={<AddIcon />}>
            New Chat
          </UIButton>
        </Stack>
        {/* sx={Utils.NoDataFoundStyling} */}
        <Stack data-role="content">
          {/* <Image src={NoTransactionFound} />
                    <Typography variant='body1' mt={3} color='textDisabled' fontWeight={"bold"}>No Transaction Found.</Typography> */}
          {/* <Stack border={"2px solid black"}></Stack> */}
          <ChatMessage />
          <ChatMessage />
          <ChatMessage />
          <ChatMessage />
          <ChatMessage />
          <ChatMessage />
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default ChatsPage

const ChatMessage = () => {
  return (
    <Link
      href={'/transport/chats/1'}
      style={{ textDecoration: 'none', color: 'inherit' }}
    >
      <Stack
        sx={{
          '&:hover': {
            backgroundColor: 'background.paper',
            cursor: 'pointer',
          },
        }}
        py={1.5}
        px={3}
        direction={'row'}
        justifyContent={'space-between'}
        alignItems={'end'}
        borderTop={'1px solid rgba(232, 232, 232, 1)'}
      >
        <Stack direction={'row'} spacing={1}>
          <Avatar src="/user-avatar.png" alt="User Avatar" />
          <Stack>
            <Typography variant="subtitle1" fontWeight={'bold'} color="primary">
              TownSend Seary
            </Typography>
            <Typography variant="caption">What's up, how are you?</Typography>
          </Stack>
        </Stack>
        <Stack>
          <Box
            sx={{
              mx: 'auto',
              bgcolor: 'primary.main',
              height: 25,
              width: 25,
              borderRadius: '50%',
              justifyContent: 'center',
              display: 'flex',
              alignItems: 'center',
              color: 'text.light',
            }}
          >
            <Typography variant="caption">3</Typography>
          </Box>
          <Typography variant="caption" mt={0.4}>
            03:41 PM
          </Typography>
        </Stack>
      </Stack>
    </Link>
  )
}
