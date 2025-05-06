'use client'
import { SearchIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import {
  FLOW_SPACER,
  status,
  transactionStatus,
} from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import {
  Chip,
  Grid2,
  Stack,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
} from '@mui/material'
import dayjs from 'dayjs'
import Link from 'next/link'
import { Fragment, useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'

const transactionsThLabels = [
  'Tender Title',
  'Bid id',
  'Amount Charge',
  'Bid Amount',
  'Platform Fees',
  'Status',
  'Stripe Pay id',
  'Transaction Date',
]

const allStatus = {
  success: 'Success',
  pending: 'Pending',
  failed: 'Failed',
}

const TransactionsPage = () => {
  const { showToast } = useToast()
  const matches = useMediaQuery('(min-width:600px)')
  const [spending, setSpending] = useState([])
  const [loading, setLoading] = useState(false)
  const [totalSpending, setTotalSpending] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [page, setPage] = useState(1)
  const { user } = useSelector((state) => state.appReducer)
  const dispatch = useDispatch()
  const [search, setSearch] = useState('')
  const [status_, setStatus] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [orgId, setOrgId] = useState('')

  // Date range state
  const [dateRange, setDateRange] = useState({
    from: null,
    to: null,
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

  const fetchSpending = async () => {
    const payload = {
      page,
      per_page: 10,
      // organization_id: user.id,
      ...(debouncedSearch !== '' && { search: debouncedSearch }),
      ...(orgId !== '' && { organization_id: orgId }),
      ...(status_ !== '' && { status: status_ }),
      ...(dateRange.from && {
        start_date: dayjs(dateRange.from).startOf('d').toISOString(),
      }),
      ...(dateRange.to && {
        end_date: dayjs(dateRange.to).endOf('d').toISOString(),
      }),
    }

    try {
      setLoading(true)
      const { data } = await ApiManager({
        path: '/transactions',
        method: 'get',
        params: payload,
      })
      if (data?.response?.details) {
        setSpending(data?.response?.details)
        setTotalSpending(data?.response?.extra?.totalItems)
        setTotalPages(data?.response?.extra?.totalPages)
      }
      console.log('transaction data', data?.response?.details)
    } catch (error) {
      console.error('Error fetching reviews:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500)

    return () => {
      clearTimeout(handler)
    }
  }, [search])

  useEffect(() => {
    // Reset to page 1 whenever any filter changes
    setPage(1)
  }, [debouncedSearch, status_, dateRange.from, dateRange.to, orgId])

  useEffect(() => {
    fetchSpending()
  }, [debouncedSearch, status_, dateRange.from, dateRange.to, orgId, page])

  const renderRow = (item, index) => {
    return (
      <TableRow key={index}>
        <TableCell size="small">
          <Link
            style={{ textDecoration: 'none', color: 'inherit' }}
            href={`/${
              user.role === 'organization' ? 'organization' : 'admin'
            }/tenders/${item?.bid?.tender?.id}`}
            passHref
          >
            <Typography
              sx={{
                color: 'text.primary',
                '&:hover': {
                  color: '#0090f3',
                  textDecoration: 'underline',
                },
              }}
            >
              {item?.bid?.tender?.title || '-'}
            </Typography>
          </Link>
        </TableCell>
        <TableCell size="small">
          <Link
            style={{ textDecoration: 'none', color: 'inherit' }}
            href={`/${
              user.role === 'organization' ? 'organization' : 'admin'
            }/bids/${item?.bid?.id}`}
            passHref
          >
            <Typography
              sx={{
                color: 'text.primary',
                '&:hover': {
                  color: '#0090f3',
                  textDecoration: 'underline',
                },
              }}
            >
              {item?.bid?.id.length > 12
                ? item?.bid?.id.slice(0, 12) + '...'
                : item?.bid?.id || '-'}
            </Typography>
          </Link>
        </TableCell>
        <TableCell size="small">
          <Typography>${item?.total_amount_charged || '-'} </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>${item?.bid_amount || '-'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>${item?.platform_amount || '-'}</Typography>
        </TableCell>
        <TableCell
          sx={{ cursor: item?.failure_reason ? 'pointer' : 'auto' }}
          size="small"
        >
          <Tooltip title={item?.failure_reason || ''} placement="top-center">
            <Chip
              label={status[item?.status]?.label}
              sx={{ bgcolor: status[item?.status]?.color }}
            />
          </Tooltip>
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.stripe_payment_intent_id || '-'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>
            {dayjs(item?.created_at).format(
              process.env.NEXT_PUBLIC_DATE_FORMAT
            ) || '-'}
          </Typography>
        </TableCell>
      </TableRow>
    )
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      <Typography variant="h4" fontWeight={'bold'}>
        Spendings
      </Typography>

      <SectionWrapper>
        <Stack
          data-role="header"
          width={'100%'}
          direction={'row'}
          flexWrap={'wrap'}
          justifyContent={'space-between'}
          columnGap={'10px'}
          rowGap={1}
          py={2}
        >
          <Grid2 container spacing={2}>
            {/* <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UiAutoComplete
                onChange={(e) => {
                  setOrgId(e?.id)
                }}
                // control={control}
                name="organization"
                size="small"
                label="Organization"
                url={`/users?search=${search}&page=${page}&per_page=250&role=organization`}
                placeholder="Search organization"
              />
            </Grid2> */}
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <InputField
                label="Search here..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="small"
                icon={<SearchIcon />}
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <SelectBox
                fullWidth
                initValue={status_}
                size="small"
                handleChange={(e) => setStatus(e.target.value)}
                label="Status"
                items={transactionStatus}
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UIDatePicker
                disablePast={false}
                name="from_date"
                placeholder="From"
                value={dateRange.from}
                onChange={(date) => handleDateChange('from', date)}
                sx={{ width: '100%' }}
                errorMessage=""
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UIDatePicker
                disablePast={false}
                name="to_date"
                placeholder="To"
                value={dateRange.to}
                onChange={(date) => handleDateChange('to', date)}
                minDate={dateRange.from} // Ensures "To" date can't be before "From"
                sx={{ width: '100%' }}
                errorMessage=""
              />
            </Grid2>
          </Grid2>
        </Stack>

        <Stack data-role="content">
          <TableContainer
            sx={{ whiteSpace: 'noWrap' }}
            isLoading={loading}
            thContent={transactionsThLabels?.map((value, i) => (
              <TableCell key={i}>
                <Typography
                  variant="h6"
                  color="text.primary"
                  fontWeight={'bold'}
                >
                  {value}
                </Typography>
              </TableCell>
            ))}
            spanTd={transactionsThLabels?.length}
            page={page}
            totalPages={totalPages}
            isContent={spending?.length}
            callBack={(value) => {
              setPage(value)
            }}
          >
            {spending?.map((item, i) => {
              return <Fragment key={i}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default TransactionsPage
