'use client'
import { SearchIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import { FLOW_SPACER, status as globalStatus } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import {
  Chip,
  Grid2,
  Stack,
  TableCell,
  TableRow,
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
  'Amount Earn',
  'Bid Amount',
  'Platform Fees',
  'Status',
  'Stripe Transfer id',
  'Created Date',
  'Transfer Date',
]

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
  const [status, setStatus] = useState('all')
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
      ...(debouncedSearch !== '' && { search: debouncedSearch }),
      ...(status !== 'all' && { status }),
      ...(orgId !== '' && { organization_id: orgId }),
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
        path: '/earnings',
        method: 'get',
        params: payload,
      })
      if (data?.response?.details) {
        setSpending(data?.response?.details)
        setTotalSpending(data?.response?.extra?.totalItems)
        setTotalPages(data?.response?.extra?.totalPages)
      }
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
    setPage(1);
  }, [debouncedSearch, status, dateRange.from, dateRange.to, orgId])

  useEffect(() => {
    fetchSpending()
  }, [debouncedSearch, status, dateRange.from, dateRange.to, orgId, page])

  const renderRow = (item, index) => {
    return (
      <TableRow key={index}>
        <TableCell size="small">
          <Link
            style={{
              textDecoration: 'none',
            }}
            href={`/${
              user.role === 'organization' ? 'organization' : 'admin'
            }/tenders/${item?.tender?.id}`}
            passHref
          >
            <Typography
              component="a"
              sx={{ color: 'text.primary', ':hover': { color: '#0090f3' } }}
            >
              {item?.tender?.title || '-'}
            </Typography>
          </Link>
        </TableCell>
        <TableCell size="small">
          <Link
            style={{
              textDecoration: 'none',
            }}
            href={`/${
              user.role === 'organization' ? 'organization' : 'admin'
            }/bids/${item?.bid?.id}`}
            passHref
          >
            <Typography
              component="a"
              sx={{ color: 'text.primary', ':hover': { color: '#0090f3' } }}
            >
              {item?.bid?.id.length > 12
                ? item?.bid?.id.slice(0, 12) + '...'
                : item?.bid?.id || '-'}
            </Typography>
          </Link>
        </TableCell>
        <TableCell size="small">
          <Typography>${item?.total_earned || '-'} </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>${item?.bid_amount || '-'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>${item?.platform_amount || '-'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Chip
            label={globalStatus[item?.status]?.label}
            sx={{ bgcolor: globalStatus[item?.status]?.color }}
          />
        </TableCell>
        <TableCell size="small">
          {item?.stripe_transfer_payment_intent_id || '-'}
        </TableCell>
        <TableCell size="small">
          <Typography>
            {dayjs(item?.transaction?.created_at).format(
              process.env.NEXT_PUBLIC_DATE_FORMAT
            ) || '-'}
          </Typography>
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
        Earnings
      </Typography>

      <SectionWrapper>
        <Stack
          p={1}
          data-role="header"
          width={'100%'}
          direction={'row'}
          flexWrap={'wrap'}
          justifyContent={'space-between'}
          columnGap={'10px'}
          rowGap={1}
        >
          <Grid2 container spacing={2}>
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
                initValue={status || 'success'}
                size="small"
                handleChange={(e) => setStatus(e.target.value)}
                label="Status"
                items={earningStatus}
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
            {/* <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UiAutoComplete
                onChange={(e) => {
                  setOrgId(e?.id)
                }}
                name="organization"
                size="small"
                label="Organization"
                url={`/users?search=${search}&page=${page}&per_page=250&role=organization`}
                placeholder="Search organization"
              />
            </Grid2> */}
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <UIDatePicker
                disablePast={false}
                name="to_date"
                placeholder="To"
                value={dateRange.to}
                onChange={(date) => handleDateChange('to', date)}
                minDate={dateRange.from}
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

export const earningStatus = [
  { label: 'Paid', value: 'PAID' },
  { label: 'Reversed', value: 'REVERSED' },
  { label: 'All', value: 'all' },
]
