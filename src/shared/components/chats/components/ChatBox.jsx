// ChatBox.jsx
'use client'
import { Box, CircularProgress, Paper, Stack, Typography } from '@mui/material'
import ChatHeader from './ChatHeader'
import MessagesContainer from './MessagesContainer'
import ChatBubble from './ChatBubble'
import ChatInput from './ChatInput'
import { ChatIcon } from '@/assests'
import { useChatContext } from './ChatContext'
import { SocketContext } from '@/shared/context/socket/SocketProvider'
import { useContext, useEffect, useRef, useState } from 'react'
import { useParams, useSearchParams } from 'next/navigation'
import ApiManager from '@/shared/hoc/useApiManager'
import InfiniteScroll from 'react-infinite-scroll-component'
import { FileUpload } from '@mui/icons-material'
import { useSelector } from 'react-redux'
import { AnimatePresence, motion } from 'framer-motion'

const ChatBox = () => {
  const {
    archived,
    setOpen,
    groupChat,
    setChats,
    messages,
    hasMore,
    chats,
    setMessages,
    loadingChat,
    setSelectedId,
    setGroupChat,
    singleChat,
    user,
  } = useChatContext()

  const searchParams = useSearchParams()
  const id = searchParams.get('id')

  const chatRef = useRef(null)
  const scrollRef = useRef(null)

  const {
    state: { socket },
  } = useContext(SocketContext)

  const { user: currentUser } = useSelector((state) => state.appReducer)

  const tenderName = groupChat?.tender?.title

  const bidderName =
    groupChat?.bid?.bidder?.first_name + ' ' + groupChat?.bid?.bidder?.last_name

  const isMyTender = groupChat?.tender?.created_by?.id === currentUser?.id

  const tenderGroup = {
    bidderName,
    tenderName,
    isMyTender,
  }

  useEffect(() => {
    socket?.on('message', handleMessage)

    return () => {
      socket?.off('message', handleMessage)
    }
  }, [socket])

  useEffect(() => {
    chatRef.current = id
  }, [id])

  useEffect(() => {
    if (id) handleMessageRead()
  }, [id, socket])

  useEffect(() => {
    setSelectedId(id)
    singleChat(id)
    if (!id) {
      setMessages([])
      setGroupChat([])
    }
  }, [id])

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

  const handleMessageRead = async () => {
    try {
      await ApiManager({
        method: 'patch',
        path: `chat/${id}/mark-all-message-read`,
      })
      setChats((prev) => {
        return prev?.map((item) =>
          item?.id === id ? { ...item, unread_count: 0 } : item
        )
      })
    } catch (error) {
      console.log('🚀 ~ handleMessageRead ~ error:', error)
    }
  }

  const handleMessage = (data) => {
    const chatId = chatRef.current

    if (chatId === data?.createdMessage?.chat?.id) {
      setMessages((prev) => [
        {
          ...data?.createdMessage,
          chat_id: data?.createdMessage?.chat?.id,
          sender_id: data?.createdMessage?.sender?.id,
        },
        ...prev,
      ])
    }
  }

  const handleScroll = async () => {
    await singleChat(id, true)
  }
  return (
    <Stack
      component={Paper}
      variant="outlined"
      sx={{
        height: '100%',
        borderRadius: '20px',
        overflow: 'hidden',
        backgroundColor: 'background.default',
      }}
    >
      <ChatHeader
        group_icon={groupChat?.group_icon}
        group={tenderGroup}
        groupChat={groupChat}
        archived={archived}
        setOpen={setOpen}
      />
      <MessagesContainer ref={scrollRef}>
        {loadingChat ? (
          <Stack height={"100%"} justifyContent={"center"} alignItems={"center"}>
            <CircularProgress />
          </Stack>
        ) : messages?.length !== 0 ? (
          <InfiniteScroll
            dataLength={messages?.length}
            next={handleScroll}
            inverse={true}
            hasMore={hasMore}
            loader={<CircularProgress sx={{ mx: 'auto', my: 1 }} size={30} />}
            scrollableTarget="scrollableDiv"
            style={{
              display: 'flex',
              flexDirection: 'column-reverse',
              gap: '24px',
            }}
          >
            {messages?.map((message, index) => {
              return (
                <motion.div
                  key={message?.id || index}
                  variants={bubbleVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <ChatBubble
                    first_name={message?.sender?.first_name}
                    last_name={message?.sender?.last_name}
                    currentUser={currentUser}
                    message={message}
                    isUser={message.sender.id === user.id}
                    {...message}
                    previousMessageDate={
                      index > 0 ? messages[index - 1]?.created_at : null
                    }
                  />
                </motion.div>
              )
            })}
          </InfiniteScroll>
        ) : (
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
            }}
          >
            <Stack
              justifyContent="center"
              alignItems="center"
              height={1}
              gap={2}
              mt={4}
            >
              <ChatIcon color="action" sx={{ fontSize: 80 }} />
            </Stack>
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{ textAlign: 'center' }}
            >
              Please select a chat to start messaging
            </Typography>
          </Box>
        )}
        {/* </Stack> */}
      </MessagesContainer>
      {!!id && (
        <Box sx={{ p: 1 }}>
          <ChatInput
            ref={scrollRef}
            setMessages={setMessages}
            endIcon={<FileUpload />}
            chatId={groupChat?.id || ''}
          />
        </Box>
      )}
    </Stack>
  )
}

export default ChatBox
