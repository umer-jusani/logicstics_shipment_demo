import React, { useEffect } from 'react'
import { useSnackbar, closeSnackbar } from 'notistack'
import { onMessage } from 'firebase/messaging'
import { useRouter } from 'next/navigation'
import {
  Card,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemText,
} from '@mui/material'
import { Close } from '@mui/icons-material'
import Link from 'next/link'
import { messaging } from '@/firebase-config/firebase-config'
import useNotifications from './useNotification'
import { useSelector } from 'react-redux'

const ForegroundHandler = () => {
  const { enqueueSnackbar } = useSnackbar()
  const router = useRouter()
  const { user } = useSelector((state) => state.appReducer)
  const { getNotificationCount } = useNotifications()

  useEffect(() => {
    if (!messaging) return

    const unsubscribe = onMessage(messaging, async (payload) => {
      console.log('Foreground message received:', payload)
      await getNotificationCount()

      const { title, body, entity_type, entity_id } = payload.data
      if (!entity_type || !entity_id) {
        console.error('Entity type or ID is missing in notification data.')
        console.error('Entity type is missing in notification data.')
        return
      }
      let redirectUrl = ''

      if (entity_type === 'chat') {
        redirectUrl = `/chats?id=${entity_id}`
      } else if (entity_type === 'tender') {
        redirectUrl = `/tenders/${entity_id}`
      } else if (entity_type === 'bid') {
        redirectUrl = `/bids/${entity_id}`
      } else if (entity_type === 'transaction') {
        redirectUrl = `/spending` // no entity_id here
      }

      enqueueSnackbar('', {
        variant: 'info',
        autoHideDuration: 5000,
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right',
        },
        content: (key) => (
          <Link
            style={{ cursor: 'pointer', textDecoration: 'none' }}
            href={`/${
              user?.role === 'organization' ? 'organization' : 'admin'
            }/${redirectUrl}`}
          >
            <Card
              sx={{
                borderRadius: '10px',
                maxWidth: '400px',
                borderLeft: 5,
                borderColor: (theme) => theme.palette.primary.main,
                p: 1,
                cursor: 'pointer',
              }}
              elevation={5}
            >
              <ListItem
                disablePadding
                secondaryAction={
                  <IconButton edge="end" onClick={() => closeSnackbar(key)}>
                    <Close />
                  </IconButton>
                }
              >
                <ListItemButton>
                  <ListItemText
                    primary={title}
                    secondary={body}
                    primaryTypographyProps={{ noWrap: true }}
                    secondaryTypographyProps={{ noWrap: true }}
                  />
                </ListItemButton>
              </ListItem>
            </Card>
          </Link>
        ),
      })
    })

    return () => unsubscribe()
  }, [enqueueSnackbar, router])

  return null
}

export default ForegroundHandler
