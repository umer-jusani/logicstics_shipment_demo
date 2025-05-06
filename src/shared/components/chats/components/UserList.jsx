// UserList.jsx
'use client'
import { Box, Divider, List, Paper, Typography } from '@mui/material'
import UserListItem from './UserListItem'
import GroupListSkeleton from './GroupListSkeleton'
import { useChatContext } from './ChatContext'
import { useContext, useEffect, useRef, useState } from 'react'
import { SocketContext } from '@/shared/context/socket/SocketProvider'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'

const UserList = () => {
  const {
    chats,
    singleChat,
    setChats,
    loading,
    selectedId,
    setLastMessageId,
    setSelectedId,
    setMessages,
  } = useChatContext()

  const searchParams = useSearchParams()

  const id = searchParams.get('id')

  const chatRef = useRef()

  useEffect(() => {
    chatRef.current = id
  }, [id])

  const {
    state: { socket },
  } = useContext(SocketContext)

  useEffect(() => {
    socket?.on('message', handleMessage)
    return () => {
      socket?.off('message', handleMessage)
    }
  }, [socket])

  const bubbleVariants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
      },
    },
  }

  const handleMessage = (data) => {
    const chatId = chatRef.current

    setChats((prev) => {
      const updatedChatId = data?.createdMessage?.chat?.id

      const updatedChats = []
      const otherChats = []

      prev?.forEach((chat) => {
        if (chat?.id === updatedChatId) {
          updatedChats.push({
            ...chat, // keep existing full chat structure
            ...data?.createdMessage?.chat, // overwrite only updated fields
            ...(chat?.id !== chatId
              ? { unread_count: Number(chat?.unread_count) + 1 }
              : {}),
          })
        } else {
          otherChats.push(chat)
        }
      })

      return [...updatedChats, ...otherChats]
    })
  }

  return (
    <Paper
      sx={{
        borderRadius: '20px',
        height: { md: 'calc(100% - 10%)', xs: 'calc(100vh - 28vh)' },
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        backgroundColor: 'background.default',
      }}
      variant="outlined"
    >
      <Typography sx={{ px: '18px', p: 2 }} variant="h6" fontWeight="bold">
        Messages
      </Typography>
      <Divider />
      <List
        sx={{
          width: 1,
          overflow: 'auto',
          height: '100%',
          '::-webkit-scrollbar': { width: '0.4em' },
          '::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0,0,0,.1)',
            borderRadius: '10px',
          },
        }}
      >
        {loading ? (
          <GroupListSkeleton />
        ) : chats?.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
              p: 3,
            }}
          >
            <Typography variant="body1" color="text.secondary">
              No chats found!
            </Typography>
          </Box>
        ) : (
          chats?.map((user, i) => {
            return (
              <motion.div
                key={user?.last_message_sent?.id || i}
                variants={bubbleVariants}
                initial="hidden"
                animate="visible"
              >
                <UserListItem
                  isArchived={user.is_archived}
                  icon={user?.group_icon}
                  user={user}
                  lastMessageAt={user?.last_message_sent_at}
                  lastMessage={user?.last_message_sent?.content}
                  unread={user?.unread_count}
                  id={user?.id}
                />
              </motion.div>
            )
          })
        )}
      </List>
    </Paper>
  )
}

export default UserList
