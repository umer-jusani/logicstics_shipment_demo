import { Card, Skeleton, Stack, Typography } from '@mui/material'
import React from 'react'

const OrganizationInfo = ({ loading, data }) => {
  if (loading) {
    return (
      <Card
        elevation={0}
        sx={{
          borderRadius: 3,
          p: 3,
          bgcolor: '#fff',
          border: '1px solid #e5e7eb',
        }}
      >
        <Stack spacing={2}>
          {[...Array(5)].map((_, index) => (
            <Stack key={index}>
              <Skeleton
                variant="text"
                width={120}
                height={24}
                sx={{ mb: 0.5 }}
              />
              <Skeleton variant="text" width={200} height={24} />
            </Stack>
          ))}
        </Stack>
      </Card>
    )
  }

  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 3,
        p: 3,
        bgcolor: '#fff',
        border: '1px solid #e5e7eb',
      }}
    >
      <Stack spacing={2}>
        <Stack>
          <Typography
            variant="subtitle2"
            fontWeight="medium"
            color="text.secondary"
            sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
          >
            Business Type
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mt: 0.5 }}>
            {data?.company_type || '--'}
          </Typography>
        </Stack>

        <Stack>
          <Typography
            variant="subtitle2"
            fontWeight="medium"
            color="text.secondary"
            sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
          >
            Location
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mt: 0.5 }}>
            {data?.country?.name || '--'}
          </Typography>
        </Stack>

        <Stack>
          <Typography
            variant="subtitle2"
            fontWeight="medium"
            color="text.secondary"
            sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
          >
            Since
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mt: 0.5 }}>
            {data?.created_at ? new Date(data.created_at).getFullYear() : '--'}
          </Typography>
        </Stack>

        <Stack>
          <Typography
            variant="subtitle2"
            fontWeight="medium"
            color="text.secondary"
            sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
          >
            Phone
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mt: 0.5 }}>
          {data?.phone_no || '--'}
          </Typography>
        </Stack>

        <Stack>
          <Typography
            variant="subtitle2"
            fontWeight="medium"
            color="text.secondary"
            sx={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
          >
            Email Address
          </Typography>
          <Typography variant="body1" color="text.primary" sx={{ mt: 0.5 }}>
          {data?.email || '--'}
          </Typography>
        </Stack>
      </Stack>
    </Card>
  )
}

export default OrganizationInfo
