'use client'
import { NotFound, PlaceHolder, userImage } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { UICountdownTimer, UiTenderCard } from '@/shared/components'
import MapComponent from '@/shared/components/google-map/google-map'
import { FLOW_SPACER } from '@/shared/constant/constant'
import UIButton from '@/shared/pure-components/button/button'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import useTender from '@/shared/services/getTender'
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Divider,
  Grid2,
  Rating,
  Skeleton,
  Slider,
  Stack,
  Typography,
} from '@mui/material'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'

const data = [
  { value: 10 },
  { value: 30 },
  { value: 20 },
  { value: 40 },
  { value: 90 },
  { value: 60 },
  { value: 80 },
  { value: 50 },
  { value: 50 },
  { value: 50 },
  { value: 50 },
  { value: 50 },
  { value: 50 },
]

const HomePage = () => {
  const [openModal, setOpenModal] = useState(false)
  const [openPriceModal, setOpenPriceModal] = useState(false)
  const [range, setRange] = useState([10, 100])
  const { user } = useSelector((state) => state.appReducer)
  const router = useRouter()

  const { loading, tenders } = useTender({
    append: true,
    params: {
      exclude_mine: true,
      exclude_archived: true,
      exclude_expired: true,
      exclude_already_bidded: true,
      organization_bidder_id: user?.id,
      per_page: 3,
      tender_status: 'approved',
    },
  })

  const { tenders: myTenders, loading: myTendersLoading } = useTender({
    append: true,
    params: {
      exclude_archived: true,
      exclude_expired: true,
      exclude_already_bidded: true,
      organization_bidder_id: user?.id,
      per_page: 3,
      created_by_id: user?.id,
    },
  })

  let coordsForMap = myTenders?.map((e) => ({
    lng: e?.dropoff_address?.coordinates?.coordinates[0],
    lat: e?.dropoff_address?.coordinates?.coordinates[1],
  }))

  return (
    <Stack spacing={FLOW_SPACER}>
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent={'space-between'}
        spacing={2}
      >
        <Typography
          variant="h4"
          fontWeight={'bold'}
          sx={{ textWrap: 'nowrap' }}
        >
          Find Your Next Deal
        </Typography>

        <UIButton
          callback={() => router.push('/organization/tenders/all')}
          sx={{ px: 4 }}
        >
          See All{' '}
        </UIButton>
      </Stack>

      <Box bgcolor={'background.default'} sx={{ p: 4 }}>
        <Grid2 container spacing={{ lg: 4, md: 4, xs: 2 }}>
          {loading
            ? Array(3)
                .fill('')
                .map((_, i) => (
                  <Grid2 item size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
                    <UiTenderCard loading />
                  </Grid2>
                ))
            : tenders?.map((tender, i) => (
                <Grid2 item size={{ xs: 12, sm: 6, lg: 4 }} key={i}>
                  <UiTenderCard tender={tender} />
                </Grid2>
              ))}
          {!tenders?.length && !loading && (
            <Stack direction="row" justifyContent="center" width={1}>
              <Stack direction="column" alignItems="center" width={1}>
                <Image src={NotFound} alt="notfound" width={200} />
                <Typography>No Tender Found</Typography>
              </Stack>
            </Stack>
          )}
        </Grid2>
      </Box>

      {/* Tenders */}
      {
        <Grid2 container spacing={4}>
          <Grid2 size={{ xs: 12, lg: 6 }}>
            <SectionWrapper>
              <Stack
                data-role="header"
                justifyContent="space-between"
                direction="row"
                flex={1}
              >
                <Typography variant="h5" fontWeight={'bold'}>
                  My Tenders
                </Typography>
                <Button component={Link} href="/organization/tenders">
                  See All
                </Button>
              </Stack>

              <Box data-role="content" >
                <Grid2 container spacing={{ md: 5, sm: 3 }}>
                  {myTendersLoading ? (
                    Array.from({ length: 3 }).map((_, index) => (
                      <Grid2 size={12} key={index}>
                        <Card sx={{ minHeight: 170 }}>
                          <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={2}
                          >
                            <Skeleton
                              variant="rectangular"
                              width={200}
                              height={170}
                              sx={{ flexShrink: 0 }}
                            />
                            <CardContent sx={{ flex: 1 }}>
                              <Stack spacing={2}>
                                <Skeleton variant="text" width="60%" />
                                <Skeleton variant="text" width="80%" />
                                <Skeleton variant="text" width="40%" />
                                <Skeleton
                                  variant="rectangular"
                                  height={20}
                                  width="100%"
                                />
                              </Stack>
                            </CardContent>
                          </Stack>
                        </Card>
                      </Grid2>
                    ))
                  ) : myTenders?.length ? (
                    myTenders?.map((myTender) => (
                      <Grid2 size={12} key={myTender?.id}>
                        <Card
                          sx={{ minHeight: 170, bgcolor: 'background.default' }}
                        >
                          <CardActionArea
                            onClick={() =>
                              router.push(
                                `/organization/tenders/${myTender?.id}`
                              )
                            }
                          >
                            <Stack
                              direction={{ xs: 'column', sm: 'row' }}
                              spacing={0}
                            >
                              {myTender?.tender_image?.url ? (
                                <CardMedia
                                  component="img"
                                  image={myTender?.tender_image?.url}
                                  sx={{
                                    bgcolor: 'primary.light',
                                    maxWidth: { xs: '100%', sm: '200px' },
                                    minHeight: '200px',
                                  }}
                                  loading="lazy"
                                />
                              ) : (
                                <Box
                                  sx={{
                                    minHeight: '200px',
                                    minWidth: { xs: '200px' },
                                    maxWidth: { xs: '100%', sm: '200px' },
                                  }}
                                >
                                  <Image
                                    src={PlaceHolder}
                                    alt="placeholder"
                                    // fill
                                    style={{
                                      bgcolor: 'primary.light',
                                      // maxWidth: { xs: '100%' },
                                      minHeight: '200px',
                                      minWidth: { xs: '200px' },
                                      width: '100%',
                                      height: '100%',
                                    }}
                                  />
                                </Box>
                              )}

                              <CardContent sx={{ flex: 1, pr: 1 }} >
                                <Stack
                                  spacing={2}
                                  height={'fit-content'}
                                  flex={1}
                                  alignSelf={'center'}
                                  width={'100%'}
                                  // minWidth={'200px'}
                                  // mr={10}
                                >
                                  <Typography
                                    variant="h6"
                                    color="text.secondary"
                                    sx={{
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                      // width: '90%',
                                      // maxWidth: "80%"
                                      width: { xs: '100%', sm: '200px', md: "200px" },
                                    }}
                                  >
                                    {myTender?.title}
                                  </Typography>
                                  <Stack
                                    direction="row"
                                    justifyContent={'space-between'}
                                    gap={3}
                                    py={1}
                                    sx={{ borderBlock: '2px dotted #DEDDF5' }}
                                  >
                                    <Typography
                                      variant="body2"
                                      fontWeight="bold"
                                      width={'min-content'}
                                      color="text.secondary"
                                    >
                                      Quantity
                                      <Typography
                                        component={'span'}
                                        variant="body2"
                                      >
                                        {' ' + (myTender?.quantity ?? 1)}
                                      </Typography>
                                    </Typography>
                                    <Divider
                                      sx={{
                                        border:
                                          '1px solid rgba(191, 190, 232, 1)',
                                      }}
                                    />
                                    <Typography
                                      variant="body2"
                                      color="green"
                                      fontWeight="bold"
                                    >
                                      Target Price
                                      <Typography
                                        variant="body2"
                                        color="textPrimary"
                                      >
                                        ${myTender?.tender_budget_amount}
                                      </Typography>
                                    </Typography>
                                  </Stack>
                                  <Typography
                                    variant="body2"
                                    color="rgba(0, 0, 0, 1)"
                                    component="span"
                                  >
                                    <UICountdownTimer
                                      deadline={myTender?.bid_deadline}
                                    />
                                  </Typography>
                                  {/* <UiButton text={'Submit A Bid'} variant="contained" size="medium" /> */}
                                </Stack>
                              </CardContent>
                            </Stack>
                          </CardActionArea>
                        </Card>
                      </Grid2>
                    ))
                  ) : (
                    <Stack
                      direction="column"
                      justifyContent="center"
                      alignItems="center"
                      mx="auto"
                    >
                      <Stack
                        direction="column"
                        alignItems="center"
                        width={1}
                        gap={1}
                      >
                        <Image src={NotFound} alt="notfound" width={300} />
                        <Typography variant="h6">
                          You have not created any tenders yet.
                        </Typography>
                        <Typography variant="h6" color="primary">
                          Create
                        </Typography>
                      </Stack>
                    </Stack>
                  )}
                </Grid2>
              </Box>
            </SectionWrapper>
          </Grid2>

          <Grid2 size={{ xs: 12, lg: 6 }}>
            <MapComponent coordinates={coordsForMap} />
          </Grid2>
        </Grid2>
      }

      {/* Modal */}
      <ModalWrapper
        open={openModal}
        showImageUploader={false}
        size="md"
        onClose={() => setOpenModal(false)}
      >
        <Box px={2}>
          <Stack direction="row" spacing={1} alignItems="center" mb={5}>
            <Avatar
              alt="John Smith"
              src={'https://via.placeholder.com/150' || userImage}
            />
            <Stack>
              <Typography variant="h6" fontWeight="bold">
                Company Name
              </Typography>
              <Typography variant="caption">comapny@gmail.com</Typography>
            </Stack>
          </Stack>

          {/* Second Child */}
          <Stack direction="row" justifyContent="space-between">
            {/* Company Information */}
            <Stack spacing={2}>
              <Typography variant="h6">Company Information</Typography>
              <Stack spacing={0.6}>
                {companyInformation.map((ele) => (
                  <CompanyInfo key={ele.id} data={ele} />
                ))}
              </Stack>
            </Stack>

            {/* Reviews */}
            <Stack spacing={2}>
              <Typography variant="h6">Reviews</Typography>
              <Stack spacing={1} sx={{ width: 'max(500px, 500px)' }}>
                {Array(2)
                  .fill(null)
                  .map((ele, index) => (
                    <ReviewCard key={index} />
                  ))}
              </Stack>
            </Stack>
          </Stack>
        </Box>
      </ModalWrapper>

      {/* Price Range Modal */}
      <ModalWrapper
        open={openPriceModal}
        showImageUploader={false}
        size="sm"
        onClose={() => setOpenPriceModal(false)}
      >
        <Stack p={2}>
          <Typography variant="h5" fontWeight="bold">
            Price Range
          </Typography>
          <Stack>
            <PriceRangeSelector setValue={setRange} value={range} />
          </Stack>
          {/* Display Range */}
          <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'space-between'}
          >
            <Stack>
              <Typography fontWeight={'bold'}>Minimum</Typography>
              <UIButton variant="text" color="text">
                {range[0]}
              </UIButton>
            </Stack>
            <Stack>
              <Typography fontWeight={'bold'}>Maximum</Typography>
              <UIButton variant="text" color="text">
                {range[1]}
              </UIButton>
            </Stack>
          </Stack>
        </Stack>
      </ModalWrapper>
    </Stack>
  )
}

export default HomePage

const ReviewCard = () => {
  return (
    <Stack
      sx={{ width: '100%', padding: 2, borderRadius: 3, boxShadow: 2, flex: 1 }}
      spacing={2}
    >
      <Stack
        direction="row"
        spacing={2}
        alignItems="center"
        justifyContent={'space-between'}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar src="https://via.placeholder.com/50" alt="User Avatar" />
          <Stack>
            <Typography variant="subtitle1" fontWeight="bold">
              Rohan
            </Typography>
            <Rating
              value={3.5}
              sx={{ color: 'primary.main' }}
              precision={0.5}
              readOnly
              size="small"
            />
          </Stack>
        </Stack>
        <Typography variant="body2" sx={{ marginLeft: 'auto' }}>
          Oct 29, 2023
        </Typography>
      </Stack>

      <Stack>
        <Typography variant="body1" sx={{ marginTop: 1 }}>
          Amazing Products.
        </Typography>
        <Typography variant="body2">Very nice and great products.</Typography>
      </Stack>
    </Stack>
  )
}

const CompanyInfo = ({ data }) => {
  const { title, value } = data

  return (
    <Stack>
      <Typography variant="subtitle1" fontWeight={'medium'}>
        {title}
      </Typography>
      <Typography variant="body2">{value}</Typography>
    </Stack>
  )
}

function PriceRangeSelector({ value, setValue }) {
  return (
    <Box sx={{ p: 3 }}>
      {/* Histogram */}
      <ResponsiveContainer width="100%" height={100}>
        <BarChart data={data}>
          <XAxis dataKey="value" hide />
          <YAxis hide />
          <Bar barSize={22} dataKey="value" fill="#2196f3" />
        </BarChart>
      </ResponsiveContainer>

      {/* Range Slider */}
      <Slider
        value={value}
        onChange={(e, newValue) => setValue(newValue)}
        valueLabelDisplay="auto"
        min={10}
        max={100}
      />
    </Box>
  )
}

const companyInformation = [
  { id: 1, title: 'Bussiness Type', value: 'Software Development' },
  { id: 2, title: 'Location', value: 'New York' },
  { id: 3, title: 'Since', value: '1998' },
  { id: 4, title: 'Phone', value: '+00 000 000 000' },
  { id: 5, title: 'Email Address', value: 'abc@gmail.com' },
]
