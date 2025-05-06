import { pdfPreview } from '@/assests'
import formatLinkText from '@/shared/helper/formatLinkText'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import { Avatar, Box, Stack, Typography, Chip, Divider } from '@mui/material'
import dayjs from 'dayjs'
import isToday from 'dayjs/plugin/isToday'
import isYesterday from 'dayjs/plugin/isYesterday'
import Image from 'next/image'
import { useState } from 'react'

dayjs.extend(isToday)
dayjs.extend(isYesterday)

// ChatBubble Component
const ChatBubble = ({
  messages,
  isUser,
  content,
  currentUser,
  message,
  created_at,
  media,
  first_name,
  last_name,
  showDateDivider = true,
  previousMessageDate = null,
}) => {
  const [openModal, setOpenModal] = useState(false)

  const role = message?.sender?.role

  const adminOrSuperAdmin =
    role === 'admin' ? '(Admin)' : role === 'super_admin' ? '(Super Admin)' : ''

  const isPdf = media?.type === 'pdf'

  const getDateLabel = (date) => {
    const messageDate = dayjs(date)
    if (messageDate.isToday()) {
      return 'Today'
    } else if (messageDate.isYesterday()) {
      return 'Yesterday'
    }
    return messageDate.format('MMM D, YYYY')
  }

  const shouldShowDivider = () => {
    if (!showDateDivider || !created_at) return false
    if (!previousMessageDate) return true

    // const currentLabel = getDateLabel(created_at)
    // console.log('🚀 ~ shouldShowDivider ~ created_at:', currentLabel)
    // const previousLabel = getDateLabel(previousMessageDate)
    // console.log('🚀 ~ shouldShowDivider ~ previousMessageDate:', previousLabel)

    // return currentLabel !== previousLabel
  }

  return (
    <>
      {/* {shouldShowDivider() && (
        <Divider sx={{ my: 2 }}>
          <Chip label={getDateLabel(created_at)} size="small" />
        </Divider>
      )} */}
      <Stack
        direction="row"
        spacing={1}
        justifyContent={isUser ? 'flex-end' : 'flex-start'}
      >
        {!isUser && (
          <Stack direction="row" spacing={1}>
            <Avatar sx={{ width: '30px', height: '30px' }} />
          </Stack>
        )}
        <Box sx={{ width: 'calc(100% - 60px)' }}>
          <Box
            sx={{
              bgcolor: content && (isUser ? 'primary.light' : '#d4d4d4'),
              width: 'max-content',
              px: 2,
              py: 0.8,
              maxWidth: '60%',
              wordBreak: 'break-word',
              borderRadius: isUser
                ? '15px 0px 15px 15px'
                : '0px 15px 15px 15px',
              my: 0.5,
              ml: isUser ? 'auto' : '0',
            }}
          >
            {currentUser?.id !== message?.sender?.id && (
              <Typography fontWeight="bold" fontSize="0.9rem">
                {first_name} {last_name} {adminOrSuperAdmin}
              </Typography>
            )}
            {!!media?.url && (
              <Box
                sx={{
                  cursor: 'pointer',
                }}
                onClick={() => {
                  if (isPdf && window !== undefined) {
                    window.open(media?.url, '_blank')
                  } else {
                    setOpenModal(true)
                  }
                }}
              >
                <Image
                  src={isPdf ? pdfPreview : media?.url}
                  unoptimized
                  height={isPdf ? 100 : 200}
                  alt=""
                  width={isPdf ? 70 : 0}
                  style={{
                    width: '100%',
                  }}
                />
              </Box>
            )}
            <Typography sx={{ whiteSpace: 'pre-line' }}>
              {formatLinkText(content)}
            </Typography>
          </Box>
          <Stack width={1} justifyContent={isUser ? 'flex-end' : 'flex-start'}>
            <Typography
              variant="body2"
              color="#9D9D9D"
              sx={{ textAlign: isUser ? 'right' : 'left' }}
            >
              {dayjs(created_at).format('hh:mm A')}
            </Typography>
          </Stack>
        </Box>
      </Stack>
      <ImageModal
        openModal={openModal}
        media={media}
        setOpenModal={setOpenModal}
      />
    </>
  )
}

export default ChatBubble

const ImageModal = ({ openModal, media, setOpenModal = () => {} }) => (
  <ModalWrapper
    open={openModal}
    dialogContentSx={{ padding: 0 }}
    onClose={() => setOpenModal(false)}
  >
    <Image
      src={media?.url}
      unoptimized
      height={0}
      width={0}
      style={{
        width: '100%',
        height: '100%',
        maxHeight: '90vh',
      }}
    />
  </ModalWrapper>
)
