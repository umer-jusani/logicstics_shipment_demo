import { Avatar, Card, Rating, Stack, Typography } from '@mui/material'
import dayjs from 'dayjs'

const ReviewCard = ({ item }) => {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: '16px',
        border: '1px solid #E8E8E8',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
        },
        overflow: 'hidden',
        p: 3,
        background: '#FFFFFF',
      }}
    >
      <Stack spacing={2}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
        >
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar
              src="https://via.placeholder.com/50"
              alt="User Avatar"
              sx={{
                width: 40,
                height: 40,
                bgcolor: '#E8E8E8',
              }}
            />
            <Typography
              sx={{
                fontSize: '16px',
                fontWeight: 500,
                color: '#333333',
              }}
            >
              {item?.given_to?.first_name} {item?.given_to?.last_name}
            </Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Rating
              value={item.rating}
              readOnly
              sx={{
                color: '#FFD700',
                '& .MuiRating-icon': {
                  fontSize: '20px',
                },
              }}
            />
            <Avatar
              sx={{
                width: 24,
                height: 24,
                bgcolor: '#00BFA6',
                fontSize: '14px',
              }}
            >
              ✓
            </Avatar>
          </Stack>
        </Stack>

        <Typography
          sx={{
            fontSize: '14px',
            color: '#666666',
            lineHeight: 1.6,
            mt: 1,
          }}
        >
          {item.review}
        </Typography>

        <Typography
          sx={{
            fontSize: '12px',
            color: '#999999',
            mt: 1,
          }}
        >
          {dayjs(item?.given_to?.created_at).format('DD/MM/YYYY HH:mm A')}
        </Typography>
      </Stack>
    </Card>
  )
}
export default ReviewCard
