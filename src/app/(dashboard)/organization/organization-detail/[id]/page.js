'use client'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import RatingModal from '@/shared/components/RatingModal'
import UiButton from '@/shared/components/UiButton'
import { companyInformation, FLOW_SPACER } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'

import {
  Avatar,
  Box,
  Grid,
  Rating,
  Stack,
  Typography,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  TextField,
  Skeleton,
} from '@mui/material'
import dayjs from 'dayjs'
import React, { useEffect, useState, useCallback } from 'react'
import ReviewCardSkeleton from '@/shared/components/ReviewCardSkeleton'
import ReviewCard from '@/shared/components/ReviewCard'
import OrganizationInfo from '@/shared/components/OrganizationInfo'
import { useParams } from 'next/navigation'

const OrganizationDetail = () => {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [reviews, setReviews] = React.useState([])
  const [loading, setLoading] = React.useState(true)
  const [reviewMessage, setReviewMessage] = React.useState('')
  const [totalReviews, setTotalReviews] = useState(0)
  const [organization, setOrganization] = useState({})
  const { id } = useParams()

  const fetchReviews = useCallback(async () => {
    try {
      setLoading(true)
      const { data } = await ApiManager({
        path: '/review-rating',
        method: 'get',
        params: { user_id: id },
      })
      console.log('🚀 ~ fetchReviews ~ data:', data)
      if (data?.response?.details) {
        setReviews(data.response.details)
        setTotalReviews(data.response.extra.totalItems)
      }
    } catch (error) {
      console.error('Error fetching reviews:', error)
    } finally {
      setLoading(false)
    }
  }, [id])
  console.log("🚀 ~ OrganizationDetail ~ id:", id)

  const fetchingOrganization = useCallback(async () => {
    try {
      const { data } = await ApiManager({
        path: `/users/${id}`,
        method: 'get',
      })
      console.log('🚀 ~ fetchingOrganization ~ data:', data)
      setOrganization(data.response.details)
    } catch (error) {
      console.log('🚀 ~ fetchingOrganization ~ error:', error)
    }
  })
  useEffect(() => {
    fetchReviews()
    fetchingOrganization()
  }, [fetchReviews])

  const handleRatingModalClose = useCallback(() => {
    setOpenRatingModal(false)
  }, [])

  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />
      <SectionWrapper>
        {/* Header Section */}
        {loading ? (
          <Stack
            data-role="header"
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
            width={'100%'}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Skeleton variant="circular" sx={{ width: 50, height: 50 }} />
              <Stack>
                <Skeleton
                  variant="text"
                  width={150}
                  height={32}
                  sx={{ mb: 0.5 }}
                />
                <Skeleton variant="text" width={200} height={20} />
              </Stack>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              <Skeleton
                variant="rectangular"
                width={120}
                height={24}
                sx={{ borderRadius: 1 }}
              />
              <Skeleton variant="text" width={100} height={24} />
            </Stack>
          </Stack>
        ) : (
          <Stack
            data-role="header"
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
            width={'100%'}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Avatar
                alt="John Smith"
                src={organization?.profile_image?.url}
                sx={{ width: 50, height: 50 }}
              />
              <Stack>
                <Typography
                  sx={{ textWrap: 'nowrap' }}
                  variant="h6"
                  fontWeight="bold"
                >
                  {organization?.first_name || '--'} {organization?.last_name}
                </Typography>
                <Typography variant="caption">{organization?.email}</Typography>
              </Stack>
            </Stack>
            <Stack direction="row" spacing={1} alignItems="center">
              {organization?.no_of_ratings ? (
                <>
                  <Rating
                    value={4.5}
                    readOnly
                    precision={0.5}
                    sx={{ color: '#FFD700' }}
                  />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontWeight: 500 }}
                  >
                    {reviews[0]?.given_to?.average_rating} (
                    {totalReviews || '0'} reviews)
                  </Typography>
                </>
              ) : (
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ fontWeight: 500 }}
                >
                  No Reviews Yet!
                </Typography>
              )}
            </Stack>
          </Stack>
        )}
        <Grid
          item
          xs={12}
          md={4}
          sx={{ textAlign: { xs: 'center', md: 'right' } }}
        ></Grid>

        {/* Main Content */}
        <Grid data-role="content" container spacing={4}>
          {/* Company Information */}
          <Grid item xs={12} md={4}>
            <Typography
              variant="h6"
              fontWeight="bold"
              color="text.primary"
              sx={{ mb: 2 }}
            >
              Company Information
            </Typography>
            <OrganizationInfo loading={loading} data={organization} />
          </Grid>

          {/* Reviews */}
          <Grid item xs={12} md={8}>
            <Typography
              variant="h6"
              fontWeight="bold"
              color="text.primary"
              sx={{ mb: 2 }}
            >
              Reviews
            </Typography>
            <Stack spacing={2}>
              {loading ? (
                [...Array(2)].map((_, index) => (
                  <ReviewCardSkeleton key={`skeleton-${index}`} />
                ))
              ) : reviews.length === 0 ? (
                <Stack
                  alignItems="center"
                  justifyContent="center"
                  sx={{
                    width: '100%',
                    minHeight: '362px',
                    border: '1px dashed #E8E8E8',
                    borderRadius: '16px',
                  }}
                >
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    sx={{
                      textAlign: 'center',
                      opacity: 0.7,
                    }}
                  >
                    No reviews yet!
                  </Typography>
                </Stack>
              ) : (
                reviews.map((item, index) => (
                  <ReviewCard item={item} key={index} />
                ))
              )}
            </Stack>
          </Grid>
        </Grid>
      </SectionWrapper>
    </Stack>
  )
}

export default React.memo(OrganizationDetail)
