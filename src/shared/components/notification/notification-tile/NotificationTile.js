'use client'
import { DeleteIcon, VisibilityIcon, WorkIcon } from '@/assests'
import { getNotificationRoute } from '@/shared/constant/constant'
import useNotifications from '@/shared/custom-hooks/useNotification'
import ApiManager from '@/shared/hoc/useApiManager'
import { setNotificationCount } from '@/store/reducer'
import {
  Avatar,
  Box,
  Button,
  ListItem,
  ListItemButton,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { usePathname, useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'

dayjs.extend(relativeTime)

export default function NotificationTile({
  notificationData = {},
  read = false,
  onclick = () => {},
}) {
  const { notification, created_at } = notificationData || {}
  const router = useRouter()
  const pathname = usePathname()
  const { user } = useSelector((state) => state.appReducer)
  const dispatch = useDispatch()
  const { getNotificationCount } = useNotifications(false)

  const handleClick = (notification, isRead) => {
    const route = getNotificationRoute(
      user?.role === 'super_admin' ? 'admin' : user?.role,
      notification?.entity_type,
      notification?.entity_id
    )
    route && router.push(route)
    if (isRead) return
    onclick(notification?.id)
    getNotificationCount()
  }

  return (
    <ListItem
      disablePadding
      sx={{
        mb: 2,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
        },
      }}
      onClick={() => handleClick(notification, notificationData?.is_read)}
    >
      <ListItemButton
        sx={{
          bgcolor: notificationData?.is_read
            ? 'background.paper' // Using theme's background.paper for read
            : 'background.default', // Using theme's background.default for unread
          color: 'text.primary', // Primary text color from theme
          padding: 3,
          borderRadius: '8px',
          border: 1,
          borderColor: notificationData.is_read
            ? ' rgba(0, 144, 243, 0.1)'
            : 'divider', // Using theme's divider color
          position: 'relative',
          overflow: 'hidden',
          boxShadow: notificationData?.is_read
            ? '0 0 15px rgba(0, 144, 243, 0.1)'
            : 'none', // Slightly adjusted primary.main with opacity
          '&:hover': {
            bgcolor: 'background.default', // Hover uses background.default
          },
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: '4px',
            bgcolor: notificationData?.is_read
              ? 'grey.500' // Grey for read
              : 'primary.main', // Primary color for unread
          },
        }}
      >
        <Stack spacing={1} width="100%">
          {/* Header */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Avatar
                sx={{
                  width: 32,
                  height: 32,
                  bgcolor: notificationData?.is_read
                    ? 'grey.500' // Grey for read
                    : 'primary.main', // Primary color for unread
                }}
              >
                <WorkIcon sx={{ fontSize: 16, color: 'secondary.main' }} />{' '}
                {/* Icon color */}
              </Avatar>
              <Typography
                variant="subtitle2"
                color="text.primary" // Primary text color
                fontWeight={notificationData?.is_read ? '600' : '700'}
              >
                {notification?.title}
              </Typography>
            </Stack>
            <Typography variant="caption" color="text.disabled">
              {' '}
              {/* Disabled text for timestamp */}
              {created_at ? dayjs(created_at).fromNow() : ''}
            </Typography>
          </Stack>

          {/* Content */}
          <ListItemText
            primary={
              <Typography
                variant="body2"
                color="text.primary" // Secondary text color
                sx={{
                  pl: 5,
                  borderLeft: 1,
                  borderColor: 'divider', // Divider color for border
                  ml: 2,
                  fontWeight: notificationData?.is_read ? '400' : '500',
                }}
              >
                {notification?.message}
              </Typography>
            }
          />

          {/* Actions */}
          <Stack
            direction="row"
            spacing={2}
            justifyContent="flex-end"
            sx={{
              mt: 1,
              opacity: 0,
              transition: 'opacity 0.2s',
              '.MuiListItemButton-root:hover &': {
                opacity: 1,
              },
            }}
          >
            <Button
              size="small"
              startIcon={<VisibilityIcon />}
              variant="text"
              sx={{ color: 'primary.main' }} // Button text color from primary
            >
              View
            </Button>
          </Stack>
        </Stack>

        {!notificationData?.is_read && (
          <Box
            sx={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              bgcolor: 'primary.main', // Unread indicator uses primary color
              position: 'absolute',
              right: 16,
              top: 16,
            }}
          />
        )}
      </ListItemButton>
    </ListItem>
  )
}
