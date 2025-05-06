'use client'
import { AddIcon, SearchIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import { formatNumber } from '@/shared/helper/formatNumber'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import {
  Chip,
  Grid2,
  Stack,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

const bidsLabel = [
  'Title',
  'Tender Amount',
  'Bid Amount',
  'Delivery Date',
  'Status',
]
// Sample data for designing the page
const sampleTransactions = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phoneNumber: '123-456-7890',
    status: 'Paid',
    date: '2025-02-23',
    amount: '80',
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phoneNumber: '987-654-3210',
    status: 'Unpaid',
    date: '2025-02-22',
    amount: '90',
  },
  {
    id: 3,
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice@example.com',
    phoneNumber: '555-666-7777',
    status: 'Paid',
    date: '2025-02-21',
    amount: '80',
  },
  {
    id: 4,
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael@example.com',
    phoneNumber: '111-222-3333',
    status: 'Paid',
    date: '2025-02-20',
    amount: '90',
  },
  {
    id: 5,
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily@example.com',
    phoneNumber: '444-555-6666',
    status: 'Paid',
    date: '2025-02-19',
    amount: '80',
  },
  {
    id: 6,
    firstName: 'Robert',
    lastName: 'Miller',
    email: 'robert@example.com',
    phoneNumber: '777-888-9999',
    status: 'Unpaid',
    date: '2025-02-18',
    amount: '90',
  },
  {
    id: 7,
    firstName: 'Olivia',
    lastName: 'Wilson',
    email: 'olivia@example.com',
    phoneNumber: '222-333-4444',
    status: 'Paid',
    date: '2025-02-17',
    amount: '80',
  },
  {
    id: 8,
    firstName: 'David',
    lastName: 'Martinez',
    email: 'david@example.com',
    phoneNumber: '666-777-8888',
    status: 'Paid',
    date: '2025-02-16',
    amount: '90',
  },
  {
    id: 9,
    firstName: 'Sophia',
    lastName: 'Anderson',
    email: 'sophia@example.com',
    phoneNumber: '999-000-1111',
    status: 'Unpaid',
    date: '2025-02-15',
    amount: '80',
  },
  {
    id: 10,
    firstName: 'Daniel',
    lastName: 'Thomas',
    email: 'daniel@example.com',
    phoneNumber: '555-444-3333',
    status: 'Paid',
    date: '2025-02-14',
    amount: '90',
  },
]

const TendersPage = () => {
  const [bids, setBids] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [filters, setFilter] = useState({
    page: 1,
    search: '',
  })
  const { user } = useSelector((state) => state.appReducer)
  const router = useRouter()

  useEffect(() => {
    getAllBids()
  }, [filters])

  const onFilterChange = (name, value) => {
    setFilter((prev) => {
      if (name === 'bid_status') {
        if (value === 'all') {
          const { bid_status, ...rest } = prev
          return rest
        }
        return { ...prev, [name]: value }
      }
      return { ...prev, [name]: value }
    })
  }

  const getAllBids = async () => {
    setIsLoading(true)
    try {
      const { data } = await ApiManager({
        path: `/bid?bidder_id=${user?.id}`,
        params: filters,
      })
      setBids(data?.response?.details)
    } catch (error) {
      console.log('🚀 ~ getAllBids ~ error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const renderRow = (item, index) => {
    return (
      <TableRow key={index}>
        <TableCell size="small">
          <Typography>{item?.tender?.title || '-'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>
            {formatNumber(item?.tender?.tender_budget_amount) || '-'}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{formatNumber(item?.amount) || '-'}</Typography>
        </TableCell>
        <TableCell size="small">
          {dayjs(item?.delivery_date).format(
            process.env.NEXT_PUBLIC_DATE_FORMAT
          )}
        </TableCell>
        <TableCell size="small">
          <Chip
            label={item?.status}
            color={orderStatus[item?.status]}
            size="small"
            sx={{ textTransform: 'capitalize' }}
          />
        </TableCell>
        <TableCell size="small">
          <UIButton
            variant="outlined"
            color=""
            callback={() => router.push(`/organization/bids/${item?.id}`)}
          >
            View
          </UIButton>
        </TableCell>
      </TableRow>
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
          My Bids
        </Typography>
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
          <Grid2 container spacing={2} >
            <Grid2 item size={{ xs: 12, sm: 7 }}>
              <InputField
                label="Search here..."
                value={filters?.search}
                onChange={(e) => onFilterChange('search', e.target.value)}
                size="small"
                icon={<SearchIcon />}
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 5 }}>
              <SelectBox
                fullWidth
                initValue={filters?.bid_status || 'all'}
                size="small"
                handleChange={(e) =>
                  onFilterChange('bid_status', e.target.value)
                }
                label="Status"
                items={options}
              />
            </Grid2>
          </Grid2>
        </Stack>
        <Stack data-role="content" sx={{ minHeight: 350 }}>
          <TableContainer
            sx={{ whiteSpace: 'noWrap' }}
            isLoading={isLoading}
            thContent={bidsLabel?.map((value, i) => (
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
            spanTd={bidsLabel?.length}
            page={filters?.page}
            callBack={(value) => onFilterChange('page', value)}
            isContent={bids?.length}
          >
            {bids?.map((item, i) => {
              return <Fragment key={i}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default TendersPage

const orderStatus = {
  created: 'info',
  in_transaction: 'warning',
  completed: 'success',
}
const options = [
  { label: 'All', value: 'all' },
  { label: 'Created', value: 'created' },
  { label: 'In-Transaction', value: 'in_transaction' },
  { label: 'Accepted', value: 'accepted' },
]
