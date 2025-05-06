'use client'
import { Map } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER, products } from '@/shared/constant/constant'
import SelectBox from '@/shared/form-control/select-box'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import {
  Avatar,
  Box,
  CardMedia,
  Grid2,
  Rating,
  Slider,
  Stack,
  Typography,
} from '@mui/material'
import Image from 'next/image'
import ProductGrid, { UiCardContent } from './products/ProductGrid'
import { useState } from 'react'
import UIButton from '@/shared/pure-components/button/button'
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

  const companyInformation = [
    { id: 1, title: 'Bussiness Type', value: 'Software Development' },
    { id: 2, title: 'Location', value: 'New York' },
    { id: 3, title: 'Since', value: '1998' },
    { id: 4, title: 'Phone', value: '+00 000 000 000' },
    { id: 5, title: 'Email Address', value: 'abc@gmail.com' },
  ]

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Heading */}
      <Typography variant="h4" fontWeight={'bold'}>
        Find Your Next Deal
      </Typography>

      {/* Soring */}
      <SectionWrapper>
        <Stack
          py={{ md: 1, xs: 2 }}
          data-role="header"
          columnGap={{ md: 2, xs: 1 }}
          rowGap={{ md: 2, xs: 1 }}
          direction={'row'}
          display={'flex'}
          flexWrap={'wrap'}
          alignItems={'center'}
          width={'100%'}
        >
          <Typography variant="body1" fontWeight="medium">
            Filter By:
          </Typography>
          <SelectBox
            fullWidth
            size="small"
            name="Industry"
            label="Industry"
            // initValue={source}
            // value={source}
            // handleChange={(e) => setSource(e.target.value)}
            items={[
              { label: 'All', value: 'all' },
              { label: 'Outsource', value: 'outSource' },
              { label: 'In-House', value: 'inHouse' },
            ]}
          />
          <SelectBox
            fullWidth
            size="small"
            name="Size"
            label="Size"
            items={[
              { label: 'All', value: 'all' },
              { label: 'Outsource', value: 'outSource' },
              { label: 'In-House', value: 'inHouse' },
            ]}
          />
          <SelectBox
            fullWidth
            size="small"
            name="Type"
            label="Type"
            items={[
              { label: 'All', value: 'all' },
              { label: 'Outsource', value: 'outSource' },
              { label: 'In-House', value: 'inHouse' },
            ]}
          />
          <Stack flex={1}>
            <UIButton
              width={'fit-content'}
              callback={() => setOpenPriceModal(true)}
            >
              Price Range
            </UIButton>
          </Stack>
        </Stack>

        <Stack data-role="content" bgcolor={'background.default'}>
          <ProductGrid />
        </Stack>
      </SectionWrapper>

      {/* Tenders */}
      <Grid2 container spacing={4}>
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <SectionWrapper>
            <Stack data-role="header">
              <Typography variant="h5" fontWeight={'bold'}>
                My Tenders
              </Typography>
            </Stack>

            <Box data-role="content">
              <Grid2 container spacing={{ md: 5, sm: 3 }}>
                {products.map((product) => (
                  <Grid2 size={12} key={product.id}>
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                      <CardMedia
                        component="img"
                        image={product.image.src}
                        alt={product.name}
                        sx={{
                          objectFit: 'contain',
                          bgcolor: 'primary.light',
                          maxWidth: { xs: '100%', sm: '200px' },
                          maxHeight: '200px',
                        }}
                        loading="lazy"
                      />
                      <UiCardContent product={product} isButton={false} />
                    </Stack>
                  </Grid2>
                ))}
              </Grid2>
            </Box>
          </SectionWrapper>
        </Grid2>

        <Grid2 size={{ xs: 12, lg: 6 }}>
          <Image
            src={Map}
            style={{ width: '100%' }}
            alt="Map"
            objectFit="contain"
            onClick={() => setOpenModal(true)}
          />
        </Grid2>
      </Grid2>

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
              src="https://via.placeholder.com/150"
              sx={{ width: 50, height: 50 }}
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
