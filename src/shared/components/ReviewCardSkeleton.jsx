import { Card, Stack, Skeleton } from '@mui/material'

const ReviewCardSkeleton = () => {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: '16px',
        border: '1px solid #E8E8E8',
        transition: 'all 0.2s ease-in-out',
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
            <Skeleton
              variant="circular"
              width={40}
              height={40}
              sx={{ bgcolor: '#E8E8E8' }}
            />
            <Skeleton
              variant="text"
              width={120}
              height={24}
              sx={{ bgcolor: '#E8E8E8' }}
            />
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Skeleton
              variant="rectangular"
              width={100}
              height={20}
              sx={{ bgcolor: '#E8E8E8', borderRadius: 1 }}
            />
            <Skeleton
              variant="circular"
              width={24}
              height={24}
              sx={{ bgcolor: '#E8E8E8' }}
            />
          </Stack>
        </Stack>

        <Skeleton
          variant="rectangular"
          height={60}
          sx={{ bgcolor: '#E8E8E8', borderRadius: 1 }}
        />

        <Skeleton
          variant="text"
          width={120}
          height={20}
          sx={{ bgcolor: '#E8E8E8' }}
        />
      </Stack>
    </Card>
  )
}

export default ReviewCardSkeleton
