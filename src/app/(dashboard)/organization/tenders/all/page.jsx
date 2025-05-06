'use client'
import {
  AddIcon,
  Map,
  NotFound,
  ProductOne,
  SearchIcon,
  StarBorderIcon,
  userImage,
} from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER, products } from '@/shared/constant/constant'
import SelectBox from '@/shared/form-control/select-box'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import {
  Box,
  Button,
  CircularProgress,
  Grid2,
  IconButton,
  Slider,
  Stack,
  Typography,
} from '@mui/material'
import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import UIButton from '@/shared/pure-components/button/button'
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import useTender from '@/shared/services/getTender'
import { UiTenderCard } from '@/shared/components'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import { useForm } from 'react-hook-form'
import { debounce } from 'lodash'
import InputField from '@/shared/form-control/InputField'
import { useSelector } from 'react-redux'
import { ClearSharp } from '@mui/icons-material'

const AllTenders = () => {
  const [openPriceModal, setOpenPriceModal] = useState(false)
  const [range, setRange] = useState([0, 10000000])
  const { control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  })
  let filter = watch()
  const [debouncedSearch, setDebouncedSearch] = useState(filter?.search || '')
  const { user } = useSelector((state) => state.appReducer)

  const DEFAULT_RANGE = [0, 10000000]

  const updateDebouncedSearch = useCallback(
    debounce((searchValue) => {
      setDebouncedSearch(searchValue)
    }, 500),
    []
  )

  useEffect(() => {
    updateDebouncedSearch(filter?.search)
  }, [filter?.search, updateDebouncedSearch])

  const [debouncedRange, setDebouncedRange] = useState(range)

  const updateDebouncedRange = useCallback(
    debounce((newRange) => {
      setDebouncedRange(newRange)
    }, 500),
    []
  )

  useEffect(() => {
    updateDebouncedRange(range)
  }, [range, updateDebouncedRange])

  const { tenders, loading, isLoadingMore, observerRef } = useTender({
    append: true,
    params: {
      industry_id: filter?.industry?.id,
      size_id: filter?.size?.id,
      company_type_id: filter?.type?.id,
      location: filter?.location?.name,
      search: debouncedSearch,
      exclude_mine: true,
      exclude_archived: true,
      exclude_expired: true,
      exclude_already_bidded: true,
      organization_bidder_id: user?.id,
      tender_status: 'approved',
      created_by_id: user?.id,
      ...(debouncedRange[0] !== DEFAULT_RANGE[0] && {
        price_min: debouncedRange[0],
      }),
      ...(debouncedRange[1] !== DEFAULT_RANGE[1] && {
        price_max: debouncedRange[1],
      }),
    },
  })

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Heading */}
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
          Find Your Next Tender
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <InputField
            label="Search here..."
            size="small"
            icon={
              debouncedSearch ? (
                <IconButton onClick={() => setValue('search', '')}>
                  <ClearSharp />
                </IconButton>
              ) : (
                <SearchIcon />
              )
            }
            control={control}
            name="search"
          />
        </Stack>
      </Stack>

      {/* Soring */}
      <SectionWrapper>
        <Stack
          py={{ md: 1, xs: 2 }}
          data-role="header"
          width={'100%'}
          direction={'row'}
          gap={2}
          flexWrap="wrap"
          alignItems={'center'}
        >
          <Typography variant="body1" fontWeight="medium">
            Filter By:
          </Typography> 
          <Grid2 container spacing={2} width={"100%"}>
            <Grid2 item size={{ xs: 12, sm: 6, md: 2 }}>
              <UiAutoComplete
                control={control}
                size="small"
                label="Industry"
                url={`/industry?page=1&per_page=250&status=active&exclude_mine=true`}
                name="industry"
                minWidth=''
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 2 }}>
              <UiAutoComplete
                control={control}
                size="small"
                name="size"
                label="Size"
                url={`/sizes?status=active&page=1&per_page=10`}
                minWidth=''
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 2 }}>
              <UiAutoComplete
                control={control}
                name="type"
                size="small"
                label="Type"
                url={'company-type?status=active&page=1&per_page=10'}
                minWidth=''
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 2 }}>
              <UiAutoComplete
                control={control}
                name="location"
                size="small"
                label="Location"
                url={'country?page=1&per_page=100&status=active'}
                minWidth=""
              />
            </Grid2>
          </Grid2>

          {/* <Stack flex={1}>
            <UIButton
              width={'fit-content'}
              callback={() => setOpenPriceModal(true)}
            >
              Price Range
            </UIButton>
          </Stack> */}
        </Stack>

        <Stack data-role="content" bgcolor={'background.default'}>
          <Box>
            {!loading && !tenders?.length ? (
              <Stack justifyContent="center" alignItems="center">
                <Image src={NotFound} width={300} height={250} alt="" />
                <Typography>No Tender Found</Typography>
              </Stack>
            ) : (
              <Grid2 container spacing={{ lg: 5, md: 4, xs: 2 }}>
                {loading
                  ? Array(10)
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
                {isLoadingMore && (
                  <Grid2 item size={{ xs: 12 }}>
                    <Stack alignItems="center" justifyContent="center">
                      <CircularProgress />
                    </Stack>
                  </Grid2>
                )}
              </Grid2>
            )}

            <div
              ref={observerRef}
              style={{ height: 20, background: 'transparent' }}
            ></div>
          </Box>
        </Stack>
      </SectionWrapper>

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
                {range[1] === DEFAULT_RANGE[1] ? 'Max' : range[1]}
              </UIButton>
            </Stack>
          </Stack>
        </Stack>
      </ModalWrapper>
    </Stack>
  )
}

export default AllTenders

function PriceRangeSelector({ value, setValue }) {
  return (
    <Box sx={{ p: 3 }}>
      {/* Histogram */}
      {/* <ResponsiveContainer width="100%" height={100}>
        <BarChart data={data}>
          <XAxis dataKey="value" hide />
          <YAxis hide />
          <Bar barSize={22} dataKey="value" fill="#2196f3" />
        </BarChart>
      </ResponsiveContainer> */}

      {/* Range Slider */}
      <Slider
        value={value}
        onChange={(e, newValue) => setValue(newValue)}
        valueLabelDisplay="auto"
        min={0}
        max={10000}
      />
    </Box>
  )
}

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
