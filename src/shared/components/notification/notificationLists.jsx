import InfiniteScroll from 'react-infinite-scroll-component'
import NotificationTile from './notification-tile/NotificationTile'
import { CircularProgress, List, Stack, Typography } from '@mui/material'

export default function renderNotificationList(
  notifications,
  loadMore,
  hasMore,
  handleNotificationClick
) {
  return (
    <InfiniteScroll
      dataLength={notifications.length}
      next={loadMore}
      hasMore={hasMore}
      loader={
        <Stack py={2} alignItems="center">
          <CircularProgress size={30} />
        </Stack>
      }
      endMessage={
        <Stack py={2} alignItems="center">
          <Typography variant="body2" color="text.light">
            No more notifications
          </Typography>
        </Stack>
      }
    >
      <List disablePadding>
        {notifications?.map((notification, i) => (
          <NotificationTile
            key={i}
            notificationData={notification}
            onclick={() => handleNotificationClick(notification.id)}
            link={notification?.link}
          />
        ))}
      </List>
    </InfiniteScroll>
  )
}
