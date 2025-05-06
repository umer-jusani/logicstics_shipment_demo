import { dummyMessages } from '@/shared/constant/constant'
import InputField from '@/shared/form-control/InputField'
import ApiManager from '@/shared/hoc/useApiManager'
import {
  Box,
  Button,
  IconButton,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { forwardRef, useContext, useEffect, useRef, useState } from 'react'
import SendIcon from '@mui/icons-material/Send'
import { useChatContext } from './ChatContext'
import { FileUploadIcon, pdfPreview } from '@/assests'
import CloseIcon from '@mui/icons-material/Close'
import Image from 'next/image'
import { addEllipsis } from '@/shared/helper/limitText'

const ChatInput = forwardRef(({ chatId = '' }, ref) => {
  const [sendMsg, setSendMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)

  const { setMessages, setChats } = useChatContext()
  const fileInputRef = useRef(null)
  const mobileScreen = useMediaQuery('(min-width:500px)')

  const handleInputChange = (e) => {
    setSendMsg(e.target.value)
  }

  const handleSendMessage = async () => {
    if (!sendMsg.trim() && !uploadedFile) return
    setLoading(true)
    try {
      const { data } = await ApiManager({
        path: 'chat/send-message',
        method: 'post',
        params: {
          ...(sendMsg && { content: sendMsg }),
          ...(uploadedFile && { file: uploadedFile }),
          chat_id: chatId,
        },
        header: {
          'Content-Type': 'multipart/form-data',
        },
      })
      console.log('🚀 ~ handleSendMessage ~ data:', data?.response?.details)

      if (data?.response?.details) {
        setMessages((prevMessages) => [data.response.details, ...prevMessages])
        setSendMsg('')
        setUploadedFile(null)
        setChats((prev) => {
          const updatedChatId = data?.response?.details?.chat?.id

          const updatedChats = []
          const otherChats = []

          prev?.forEach((chat) => {
            if (chat?.id === updatedChatId) {
              updatedChats.push({
                ...chat, // keep existing full chat structure
                ...data?.response?.details?.chat, // overwrite only updated fields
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
      requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.scrollTop = ref.current.scrollHeight
        }
      })
    } catch (error) {
      console.error('Failed to send message:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }
  const handleFileUpload = (event) => {
    setUploadedFile(event?.target?.files[0])
  }

  const handleIconClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '' // Reset to allow same file selection
      fileInputRef.current.click()
    }
  }

  return (
    <Box
      sx={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: '100%' }}
    >
      <Paper
        elevation={0}
        sx={{
          p: '12px',
          display: 'flex',
          alignItems: 'flex-end',
          width: '100%',
          background: 'rgba(245, 245, 245, 1)',
          borderRadius: '15px',
          height: 'auto',
          maxHeight: '150px',
          overflow: 'hidden',
        }}
      >
        <Stack flexDirection={'column'} width={'100%'}>
          <Stack
            flexDirection={'row'}
            alignItems={'center'}
            style={{
              minHeight: 10,
            }}
          >
            <InputField
              multiline
              placeholder="Type a message"
              value={sendMsg}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              variant="standard"
              fullWidth
              styles={{
                '& .MuiInputBase-root': {
                  padding: 0,
                  '&:before, &:after': {
                    display: 'none',
                  },
                },
                '& .MuiInputBase-input': {
                  maxHeight: '100px',
                  overflowY: 'auto',
                  resize: 'none',
                  '::-webkit-scrollbar': { width: '0.4em' },
                  '::-webkit-scrollbar-thumb': {
                    backgroundColor: 'rgba(0,0,0,.1)',
                    borderRadius: '10px',
                  },
                },
              }}
            />
            <>
              <input
                type="file"
                accept="image/*, application/pdf"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileUpload}
              />
              <IconButton onClick={handleIconClick}>
                <FileUploadIcon />
              </IconButton>
            </>
          </Stack>
          {!!uploadedFile && (
            <Stack
              sx={styles.image}
              flexDirection={{ xs: 'column', sm: 'row' }}
              gap={2}
            >
              <IconButton
                style={{
                  position: 'absolute',
                  top: 1,
                  right: 1,
                }}
                onClick={() => setUploadedFile(null)}
              >
                <CloseIcon
                  style={{
                    color: '#BEBEBE',
                  }}
                />
              </IconButton>
              <Image
                alt=""
                src={
                  uploadedFile?.type === 'application/pdf'
                    ? pdfPreview
                    : URL.createObjectURL(uploadedFile)
                }
                height={50}
                width={50}
              />
              {!!mobileScreen && (
                <Typography variant="subtitle2" sx={{ mr: 7 }}>
                  {addEllipsis(uploadedFile?.name, 10)}
                </Typography>
              )}
            </Stack>
          )}
        </Stack>
      </Paper>
      <Button
        color="secondary"
        loading={loading}
        variant="contained"
        sx={{
          p: '16px',
          borderRadius: '15px',
          height: '100%',
          maxHeight: '60px',
        }}
        onClick={handleSendMessage}
      >
        <SendIcon />
      </Button>
    </Box>
  )
})

export default ChatInput

const styles = {
  image: {
    border: '1px solid #DEDEDE',
    position: 'relative',
    borderRadius: 1,
    padding: 1,
    width: 'fit-content',
  },
}
