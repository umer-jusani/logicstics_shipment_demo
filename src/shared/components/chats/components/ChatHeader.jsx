import { MenuIcon, userImage } from '@/assests'
import { MoreVert } from '@mui/icons-material'
import {
  Avatar,
  Box,
  IconButton,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useSelector } from 'react-redux'

// ChatHeader Component
const ChatHeader = ({ archived, groupChat, setOpen, group_icon, group }) => {
  const router = useRouter()

  const [anchorEl, setAnchorEl] = useState(null)
  const openModal = Boolean(anchorEl)
  const { user: currentUser } = useSelector((state) => state.appReducer)
  const isAdminOrSuperAdmin =
    currentUser?.role === 'admin' || currentUser?.role === 'super_admin'

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget)
  }
  const handleClose = () => {
    setAnchorEl(null)
  }
  return (
    <Paper
      variant="outlined"
      sx={{ minHeight: '80px', backgroundColor: 'background.default' }}
    >
      <Stack direction="row" width="100%" alignItems="center">
        <IconButton
          sx={{ display: { xs: 'block', md: 'none' }, mr: 1 }}
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
        </IconButton>

        <ListItem sx={{ width: '80%' }}>
          <ListItemAvatar sx={{ minWidth: { sm: 64 } }}>
            <Avatar
              alt={group?.tenderName || 'Group'}
              src={group_icon || userImage} // Use group_icon, fallback to userImage
              onError={(e) => (e.target.src = userImage)} // Handle broken image
              sx={{
                width: { xs: 40, sm: 50, md: 54 },
                height: { xs: 40, sm: 50, md: 54 },
              }}
            />
          </ListItemAvatar>
          <ListItemText
            // primary={ || 'Select Any Group'} // Use group_name, fallback text
            primary={
              group?.tenderName ? (
                <>
                  <Typography
                    variant="h6"
                    textTransform="capitalize"
                    fontWeight="bold"
                    noWrap
                  >
                    {group?.tenderName || '-'}
                  </Typography>
                  {(group?.isMyTender || isAdminOrSuperAdmin) && (
                    <Typography
                      variant="body2"
                      textTransform="capitalize"
                      fontWeight="bold"
                      noWrap
                    >
                      {group?.bidderName || '-'}
                    </Typography>
                  )}
                </>
              ) : (
                <Typography variant="h6" fontWeight="bold" noWrap>
                  Select Any Group
                </Typography>
              )
            }
            // primaryTypographyProps={{
            //   noWrap: true,
            //   variant: 'h6',
            //   fontWeight: 'bold',
            // }}
            // secondary="online"
          />
        </ListItem>
        {!!group?.tenderName && (
          <IconButton sx={{ ml: 'auto' }} onClick={handleClick}>
            <MoreVert />
          </IconButton>
        )}
        {/* <Box
          sx={{
            mr: 1,
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
          }}
        >
        </Box> */}
      </Stack>
      <Menu
        id="basic-menu"
        anchorEl={anchorEl}
        open={openModal}
        onClose={handleClose}
      >
        {(!!group?.isMyTender || isAdminOrSuperAdmin) && (
          <MenuItem
            onClick={() =>
              router.push(`/organization/tenders/${groupChat?.tender_id}`)
            }
          >
            View Tender
          </MenuItem>
        )}
        {!group?.isMyTender && (
          <MenuItem
            onClick={() =>
              router.push(`/organization/bids/${groupChat?.bid_id}`)
            }
          >
            View Bid
          </MenuItem>
        )}
      </Menu>
    </Paper>
  )
}

export default ChatHeader
