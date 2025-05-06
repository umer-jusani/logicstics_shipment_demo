'use client'
import {
  Button,
  CircularProgress,
  Container,
  List,
  Stack,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import { DoneAllIcon } from '@/assests'
import { FLOW_SPACER } from '@/shared/constant/constant'
import NotificationsTabs from '@/shared/components/notification/NotificationsTabs'
import renderNotificationList from '@/shared/components/notification/notificationLists'
import useNotifications from '@/shared/custom-hooks/useNotification'
import { useDispatch, useSelector } from 'react-redux'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'

const Notifications = () => {
  const router = useRouter()
  const {
    notifications,
    loading,
    hasMore,
    loadMore,
    markAllAsRead,
    handleNotificationClick,
    getNotifications,
  } = useNotifications()
  const dispatch = useDispatch()
  const { notificationsPage: page } = useSelector((state) => state.appReducer)

  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />
      <SectionWrapper>
        <Stack
          direction="row"
          justifyContent="space-between"
          data-role="header"
          width={'100%'}
          flexWrap={"wrap"}
          gap={2}
        >
          <Stack>
            <Typography variant="h4" fontWeight="bold">
              Notifications
            </Typography>
          </Stack>

          <Stack direction={'row'}>
            <Button
              onClick={markAllAsRead}
              variant="contained"
              sx={{ fontSize: '13px' }}
            >
              {notifications.unread.length === 0 && (
                <DoneAllIcon sx={{ marginRight: 1, fontSize: 20 }} />
              )}
              Mark all as read
            </Button>
          </Stack>
        </Stack>
        <NotificationsTabs
          data-role="content"
          all={
            <Stack gap={3} minHeight="400px">
              {loading && page === 1 ? (
                <Stack
                  height={'400px'}
                  justifyContent={'center'}
                  alignItems={'center'}
                >
                  <CircularProgress sx={{ textAlign: 'center', mx: 'auto' }} />
                </Stack>
              ) : notifications.all.length > 0 ? (
                renderNotificationList(
                  notifications.all,
                  loadMore,
                  hasMore,
                  handleNotificationClick
                )
              ) : (
                <Stack
                  height={'400px'}
                  justifyContent={'center'}
                  alignItems={'center'}
                >
                  <Typography variant="h6">No Notifications Found</Typography>
                </Stack>
              )}
            </Stack>
          }
        />
      </SectionWrapper>
    </Stack>
  )
}

export default Notifications
