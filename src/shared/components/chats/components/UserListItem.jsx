'use client'
import { ChatIcon, userImage } from '@/assests'
import {
  Avatar,
  Badge,
  Box,
  Grid,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSelector } from 'react-redux'
import { useChatContext } from './ChatContext'
import ImageIcon from '@mui/icons-material/Image'
import { useCallback, useState } from 'react'

dayjs.extend(relativeTime)

// UserListItem Component

const UserListItem = ({
  icon,
  isArchived,
  user,
  unread,
  lastMessage,
  lastMessageAt,
  id,
}) => {
  const {
    setHasMore,
    singleChat,
    setLastMessageId,
    selectedId,
    setSelectedId,
    setMessages,
    loadingChat,
  } = useChatContext()

  const router = useRouter()

  const [isNavigating, setIsNavigating] = useState(false)

  const { user: currentUser } = useSelector((state) => state.appReducer)


  const isAdminOrSuperAdmin =
    currentUser?.role === 'admin' || currentUser?.role === 'super_admin'

  const tenderName = user?.tender?.title

  const bidderName =
    user?.bid?.bidder?.first_name + ' ' + user?.bid?.bidder?.last_name
  const isMyTender = user?.tender?.created_by?.id === currentUser?.id
  const tenderGroup = {
    bidderName,
    tenderName,
    isMyTender,
  }

  const linkStyles = {
    '&.Mui-selected': {
      backgroundColor: 'rgba(0, 0, 0, 0.04)',
      '& *': {
        transition: '0.2s all ease-in-out',
        color: 'rgba(53, 54, 54,0.78)',
      },
      '&:hover': { backgroundColor: 'transparent' },
      '&::before': { height: '100%' },
    },
    '&::before': {
      content: `''`,
      position: 'absolute',
      top: '50%',
      right: '0',
      transform: 'translateY(-50%) ',
      height: '0',
      width: '5px',
      backgroundColor: 'primary.main',
      transition: '0.2s all ease-in-out',
    },
    PointerEvent: isNavigating ? 'none' : 'auto',
    '&:hover::before': { height: '100%' },
    '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' },
  }


  // function debounce(func, delay) {
  //   let timeout
  //   return (...args) => {
  //     if (timeout) clearTimeout(timeout)
  //     timeout = setTimeout(() => func(...args), delay)
  //   }
  // }

  // const debouncedHandleClick = useCallback(
  //   debounce(() => {
  //     setLastMessageId(null)
  //     if (selectedId !== id) {
  //       setHasMore(true)
  //       router.push(`/${currentUser?.role}/chats?id=${id}`)
  //     }
  //   }, 100),
  //   [selectedId, id, currentUser?.role]
  // )

  return (
    <ListItemButton
      alignItems="center"
      dense={false}
      divider
      sx={linkStyles}
      selected={selectedId === id}
      onClick={() => {
        if(!loadingChat){
          setLastMessageId(null)
          router.push(`/${currentUser?.role}/chats?id=${id}`)
          
          if (selectedId !== id) {
            setHasMore(true)
          }
        }
      
      }}
    // onClick={debouncedHandleClick}
    >
      <Grid container width={1} spacing={2}>
        <Grid item xl={2} xs={2.5}>
          <Badge
            color="success"
            // variant="dot"
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            overlap="circular"
          >
            <Avatar
              alt={tenderGroup?.tenderName || 'icon'}
              src={icon}
              onError={(e) => (e.target.src = userImage)}
              sx={{
                width: { xs: 36, sm: 42, lg: 64 },
                height: { xs: 36, sm: 42, lg: 64 },
              }}
            />
          </Badge>
        </Grid>
        <Grid item container xs={9.5}>
          <Grid item lg={9} xs={12}>
            <ListItemText
              primary={
                <>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    noWrap
                    textTransform="capitalize"
                  >
                    {tenderGroup?.tenderName || '-'}
                  </Typography>
                  {(isMyTender || isAdminOrSuperAdmin) && (
                    <Typography
                      variant="body2"
                      textTransform="capitalize"
                      fontWeight="bold"
                      noWrap
                    >
                      {tenderGroup?.bidderName || '-'}
                    </Typography>
                  )}
                </>
              }
              secondary={
                <Stack
                  justifyContent="flex-start"
                  alignItems={'center'}
                  direction={'row'}
                  gap={1 / 2}
                >
                  {user?.last_message_sent?.media && (
                    <ImageIcon
                      sx={{
                        height: 20,
                        width: 20,
                        color: 'rgba(53, 54, 54,0.78)',
                      }}
                    />
                  )}
                  <Typography
                    variant="caption"
                    sx={{ color: 'rgba(53, 54, 54,0.78)' }}
                    fontWeight="medium"
                    noWrap
                  >
                    {lastMessage?.length > 20
                      ? lastMessage?.slice(0, 20) + ' ' + '...'
                      : user?.last_message_sent?.media
                      ? 'Photo'
                      : lastMessage || 'No messages were sent'}
                  </Typography>
                </Stack>
              }
              secondaryTypographyProps={{ noWrap: true, variant: 'body1' }}
              sx={{ my: 0, flexGrow: 1 }}
            />
          </Grid>
          <Grid item lg={3} xs={12}>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { lg: 'column' },
                justifyContent: { lg: 'flex-end', xs: 'space-between' },
                alignItems: 'flex-end',
                mt: { xs: 1, sm: 0 },
              }}
            >
              <Typography variant="body2" color="text.hint" noWrap>
                {lastMessageAt ? dayjs(lastMessageAt).fromNow() : ''}
              </Typography>
              {unread > 0 && (
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '24px',
                    height: '24px',
                    mt: 0.5,
                  }}
                >
                  <Badge badgeContent={unread || ''} color="success" />
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </ListItemButton>
  )
}

export default UserListItem
