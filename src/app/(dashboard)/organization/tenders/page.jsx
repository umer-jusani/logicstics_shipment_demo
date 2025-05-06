'use client'
import { AddIcon, SearchIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { UICountdownTimer } from '@/shared/components'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import { FLOW_SPACER, status, TENDER_STATUS } from '@/shared/constant/constant'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import useTender from '@/shared/services/getTender'
import { ClearSharp } from '@mui/icons-material'
import {
  Chip,
  Grid2,
  IconButton,
  Stack,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material'
import dayjs from 'dayjs'
import { debounce } from 'lodash'
import { useRouter } from 'next/navigation'
import { Fragment, useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'

const transactionsThLabels = [
  'Title',
  'Tender Budget Amount',
  'Quantity',
  'Status',
  'Bid Deadline',
  'Created At',
  'Country',
  'Size',
  'Action',
]

const TendersPage = () => {
  const router = useRouter()
  const { control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  })
  const { user } = useSelector((state) => state.appReducer)
  let filter = watch()

  const [debouncedSearch, setDebouncedSearch] = useState(filter?.search || '')

  const updateDebouncedSearch = useCallback(
    debounce((searchValue) => {
      setDebouncedSearch(searchValue)
    }, 500),
    []
  )

  useEffect(() => {
    updateDebouncedSearch(filter?.search)
  }, [filter?.search, updateDebouncedSearch])

  // Date range state
  const [dateRange, setDateRange] = useState({
    from: null,
    to: null,
  })

  const {
    tenders: transactions,
    loading,
    loadMore,
    totalPage,
    page,
  } = useTender({
    append: false,
    params: {
      industry_id: filter?.industry?.id,
      size_id: filter?.size?.id,
      company_type_id: filter?.type?.id,
      location: filter?.location?.name,
      search: debouncedSearch,
      created_by_id: user?.id,
      tender_status: filter?.tender_status?.id,
      ...(dateRange.from && {
        start_date: dayjs(dateRange.from).startOf('d').toISOString(),
      }),
      ...(dateRange.to && {
        end_date: dayjs(dateRange.to).endOf('d').toISOString(),
      }),
    },
  })

  const handleDateChange = (type, date) => {
    if (user === null) return
    if (type === 'from') {
      if (dateRange.to && dayjs(date).isAfter(dateRange.to)) {
        setDateRange({ from: date, to: null })

        showToast('Start date cannot be greater than End date', 'error')
        return
      }
      setDateRange({ ...dateRange, from: date })
    } else {
      if (dateRange.from && dayjs(date).isBefore(dateRange.from)) {
        showToast('End date cannot be less than From date', 'error')
        return
      }
      setDateRange({ ...dateRange, to: date })
    }
  }

  const renderRow = (item, index) => {
    return (
      <StyledTableRow key={index}>
        <TableCell
          size="small"
          sx={{
            position: 'sticky',
            left: 0,
            bgcolor: 'white',
          }}
        >
          {item?.title}
        </TableCell>
        <TableCell size="small">
          <Typography>{'$' + item?.tender_budget_amount}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.quantity ?? '1'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Chip
            label={status[item.tender_status]?.label}
            sx={{
              textTransform: 'capitalize',
              bgcolor: status[item.tender_status].color,
            }}
          />
        </TableCell>
        <TableCell size="small">
          <UICountdownTimer deadline={item?.bid_deadline} />
        </TableCell>
        <TableCell size="small">
          <Typography>
            {dayjs(item?.created_at).format(
              process.env.NEXT_PUBLIC_DATE_FORMAT
            )}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.dropoff_address?.country}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.size?.range}</Typography>
        </TableCell>
        <TableCell size="small">
          <UIButton
            variant="outlined"
            color=""
            callback={() => router.push(`/organization/tenders/${item.id}`)}
          >
            View
          </UIButton>
        </TableCell>
      </StyledTableRow>
    )
  }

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
          My Tenders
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
          <UIButton
            startIcon={<AddIcon />}
            callback={() => router.push('/organization/tenders/addTender')}
            sx={{ px: 4 }}
          >
            New Tender
          </UIButton>
        </Stack>
      </Stack>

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
          <Grid2 container spacing={2} width={'100%'}>
            {/* <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UiAutoComplete
                control={control}
                size="small"
                label="Industry"
                url={`/industry?page=1&per_page=250&status=active&exclude_mine=true`}
                name="industry"
                minWidth=""
              />
            </Grid2> */}
            <Grid2 item size={{ xs: 12, sm: 6, md: 2 }}>
              <UiAutoComplete
                control={control}
                size="small"
                name="size"
                label="Size"
                url={`/sizes?status=active&page=1&per_page=10`}
                minWidth=""
              />
            </Grid2>
            {/* <Grid2 item size={{ xs: 12, sm: 6, md: 2 }}>
              <UiAutoComplete
                control={control}
                name="type"
                size="small"
                label="Type"
                url={'company-type?status=active&page=1&per_page=10'}
                minWidth=""
              />
            </Grid2> */}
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
            <Grid2 item size={{ xs: 12, sm: 6, md: 2 }}>
              <UiAutoComplete
                control={control}
                name="tender_status"
                size="small"
                label="Status"
                opt={TENDER_STATUS}
                minWidth=""
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UIDatePicker
                disablePast={false}
                name="from_date"
                placeholder="Created From"
                value={dateRange.from}
                onChange={(date) => handleDateChange('from', date)}
                sx={{ width: '100%' }}
                errorMessage=""
                // minWidth=""
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UIDatePicker
                disablePast={false}
                name="to_date"
                placeholder="Created To"
                value={dateRange.to}
                onChange={(date) => handleDateChange('to', date)}
                minDate={dateRange.from} // Ensures "To" date can't be before "From"
                // sx={{ width: '100%' }}
                errorMessage=""
                // minWidth=""
              />
            </Grid2>
          </Grid2>
        </Stack>

        <Stack data-role="content">
          <TableContainer
            sx={{ whiteSpace: 'noWrap' }}
            thContent={transactionsThLabels.map((value, i) => (
              <TableCell
                key={i}
                sx={{
                  position: i === 0 && 'sticky',
                  left: 0,
                  bgcolor: 'white',
                }}
              >
                <Typography
                  variant="h6"
                  color="text.primary"
                  fontWeight={'bold'}
                >
                  {value}
                </Typography>
              </TableCell>
            ))}
            spanTd={transactionsThLabels.length}
            page={page}
            totalPages={totalPage}
            callBack={loadMore}
            isLoading={loading}
            isContent={transactions?.length}
          >
            {transactions?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default TendersPage
