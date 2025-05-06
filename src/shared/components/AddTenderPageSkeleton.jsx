import React from 'react'
import { Grid2, Skeleton, Stack } from '@mui/material'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'

const AddTenderSkeleton = () => {
  return (
    <Stack spacing={2}>
      <SectionWrapper>
        <Stack data-role="header" alignItems={'center'}>
          <Skeleton variant="text" width={200} height={40} />
        </Stack>
        <Grid2
          container
          spacing={4}
          data-role="content"
          sx={{ width: 'min(900px, 100%)', mx: 'auto' }}
        >
          {/* Title */}
          <Grid2 size={{ xs: 12 }}>
            <Skeleton variant="text" width={120} />
            <Skeleton
              variant="rectangular"
              height={150}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <Skeleton variant="text" width={150} />
            <Skeleton
              variant="rectangular"
              height={35}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>

          {/* Industry Autocomplete */}
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <Skeleton variant="text" width={120} />
            <Skeleton
              variant="rectangular"
              height={35}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>

          {/* Date Picker */}
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <Skeleton variant="text" width={140} />
            <Skeleton
              variant="rectangular"
              height={35}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>

          {/* Size Autocomplete */}
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <Skeleton variant="text" width={100} />
            <Skeleton
              variant="rectangular"
              height={35}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>

          {/* Budget Amount */}
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <Skeleton variant="text" width={180} />
            <Skeleton
              variant="rectangular"
              height={35}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>

          {/* Quantity */}
          <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
            <Skeleton variant="text" width={120} />
            <Skeleton
              variant="rectangular"
              height={35}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>

          {/* Map Section */}
          <Grid2 size={{ xs: 12 }}>
            <Skeleton variant="text" width={160} />
            <Skeleton
              variant="rectangular"
              height={35}
              sx={{ mt: 1, borderRadius: 1 }}
            />
            <Skeleton
              variant="rectangular"
              height={200}
              sx={{ mt: 1, borderRadius: 1 }}
            />
            <Stack direction="row" spacing={2} mt={2} alignItems="center">
              <Skeleton variant="text" width={60} />
              <Stack direction="row" spacing={2}>
                <Skeleton
                  variant="rectangular"
                  width={80}
                  height={32}
                  sx={{ borderRadius: 1 }}
                />
                <Skeleton
                  variant="rectangular"
                  width={80}
                  height={32}
                  sx={{ borderRadius: 1 }}
                />
              </Stack>
            </Stack>
          </Grid2>
          <Grid2 size={{ xs: 12, sm: 6 }}></Grid2>
          <Grid2 size={{ xs: 12, sm: 6 }}>
            {/* Buttons */}
            <Stack direction="row" justifyContent="flex-end" spacing={2} mt={3}>
              <Skeleton
                variant="rectangular"
                width={100}
                height={40}
                sx={{ borderRadius: 1 }}
              />
              <Skeleton
                variant="rectangular"
                width={100}
                height={40}
                sx={{ borderRadius: 1 }}
              />
            </Stack>
          </Grid2>
          <Grid2 size={{ xs: 12 }}>
            <Skeleton variant="text" width={120} />
            <Skeleton
              variant="rectangular"
              height={150}
              sx={{ mt: 1, borderRadius: 1 }}
            />
          </Grid2>
        </Grid2>
      </SectionWrapper>
    </Stack>
  )
}

export default AddTenderSkeleton
