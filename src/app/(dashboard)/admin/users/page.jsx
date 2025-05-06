'use client'
import { FileUploadIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER, selectOptions } from '@/shared/constant/constant'
import InputField from '@/shared/form-control/InputField'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import {
  Box,
  Button,
  CircularProgress,
  Grid2,
  IconButton,
  Skeleton,
  Stack,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { Fragment, useEffect, useState } from 'react'
import { debounce } from 'lodash'
import UISwitch from '@/shared/form-control/Switch'
import { Edit } from '@mui/icons-material'
import { useToast } from '@/shared/context/ToastContext'
import { useRouter } from 'next/navigation'
import { useSelector } from 'react-redux'
import UIDatePicker from '@/shared/form-control/DatePicker'
import dayjs from 'dayjs'
const transactionsThLabels = ['Name', 'Email', 'Date', 'Role', 'Actions']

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
    amount: '$100',
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phoneNumber: '987-654-3210',
    status: 'Unpaid',
    date: '2025-02-22',
    amount: '$250',
  },
  {
    id: 3,
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice@example.com',
    phoneNumber: '555-666-7777',
    status: 'Paid',
    date: '2025-02-21',
    amount: '$500',
  },
  {
    id: 4,
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael@example.com',
    phoneNumber: '111-222-3333',
    status: 'Paid',
    date: '2025-02-20',
    amount: '$320',
  },
  {
    id: 5,
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily@example.com',
    phoneNumber: '444-555-6666',
    status: 'Paid',
    date: '2025-02-19',
    amount: '$150',
  },
  {
    id: 6,
    firstName: 'Robert',
    lastName: 'Miller',
    email: 'robert@example.com',
    phoneNumber: '777-888-9999',
    status: 'Unpaid',
    date: '2025-02-18',
    amount: '$75',
  },
  {
    id: 7,
    firstName: 'Olivia',
    lastName: 'Wilson',
    email: 'olivia@example.com',
    phoneNumber: '222-333-4444',
    status: 'Paid',
    date: '2025-02-17',
    amount: '$600',
  },
  {
    id: 8,
    firstName: 'David',
    lastName: 'Martinez',
    email: 'david@example.com',
    phoneNumber: '666-777-8888',
    status: 'Paid',
    date: '2025-02-16',
    amount: '$450',
  },
  {
    id: 9,
    firstName: 'Sophia',
    lastName: 'Anderson',
    email: 'sophia@example.com',
    phoneNumber: '999-000-1111',
    status: 'Unpaid',
    date: '2025-02-15',
    amount: '$200',
  },
  {
    id: 10,
    firstName: 'Daniel',
    lastName: 'Thomas',
    email: 'daniel@example.com',
    phoneNumber: '555-444-3333',
    status: 'Paid',
    date: '2025-02-14',
    amount: '$350',
  },
]

function TransactionsPage() {
  const { user } = useSelector((state) => state.appReducer)
  const [transactions, setTransactions] = useState(sampleTransactions)
  const matches = useMediaQuery('(min-width:600px)')
  const [isLoading, setIsLoading] = useState({
    fetchingAdmins: true,
    updatingStatus: false,
  })
  const [admins, setAdmins] = useState({})
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('all')
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('all')
  const { showToast } = useToast()
  const router = useRouter()
  const [debouncedSearch, setDebouncedSearch] = useState('')

  const [dateRange, setDateRange] = useState({
    from: null,
    to: null,
  })

  useEffect(() => {
    console.log(search)
    const handler = setTimeout(() => {
      setAdmins([])
      setDebouncedSearch(search)
    }, 500)

    return () => {
      clearTimeout(handler)
    }
  }, [search])

  const fetchAdmins = async () => {
    try {
      setIsLoading((prevState) => ({ ...prevState, fetchingAdmins: true }))
      let path = `/users`
      let queryParams = []

      const payload = {
        page,
        per_page: 10,
        ...(debouncedSearch !== '' && { search: debouncedSearch }),
        ...(dateRange.from && {
          start_date: dayjs(dateRange.from).startOf('d').toISOString(),
        }),
        ...(dateRange.to && {
          end_date: dayjs(dateRange.to).endOf('d').toISOString(),
        }),
      }

      if (role !== 'all' && role !== '') {
        queryParams.push(`role=${role}`)
      }
      if (status !== 'all' && status !== '') {
        queryParams.push(`status=${status}`)
      }

      if (queryParams.length > 0) {
        path += `?${queryParams.join('&')}`
      }

      const { data } = await ApiManager({
        path: path,
        method: 'get',
        params: payload,
      })
      setAdmins(data?.response)
    } catch (error) {
      console.error('Error fetching admins:', error)
    } finally {
      setIsLoading((prevState) => ({ ...prevState, fetchingAdmins: false }))
    }
  }

  const handleStatusChange = async (e, id) => {
    try {
      setIsLoading((prevState) => ({
        ...prevState,
        updatingStatus: [true, id],
      }))
      let { data } = await ApiManager({
        path: `/users/manage-status/${id}`,
        method: 'patch',
        params: {
          status: e ? 'active' : 'inactive',
        },
      })

      showToast(data?.message)

      setAdmins((prevState) => {
        return {
          ...prevState,
          details: prevState?.details?.map((item) => {
            if (item?.id === id) {
              return { ...item, status: e ? 'active' : 'inactive' }
            }
            return item
          }),
        }
      })

      return data
    } catch (error) {
      showToast(error?.response?.data?.message || error?.message, 'error')
    } finally {
      setIsLoading((prevState) => ({ ...prevState, updatingStatus: false }))
    }
  }

  useEffect(() => {
    setPage(1)
  }, [search, role, status, dateRange, debouncedSearch])

  useEffect(() => {
    fetchAdmins()
  }, [search, role, status, page, dateRange, debouncedSearch])

  const RenderRow = ({ item, index, handleStatusChange, isLoading }) => {
    return (
      <TableRow
        key={index}
        sx={{
          '& td': {
            borderColor: 'rgba(232, 232, 232, 1)',
          },
        }}
      >
        <TableCell size="small">
          <Typography>
            {item?.first_name || '-'} {item?.last_name || '-'}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.email || '-'}</Typography>
        </TableCell>
        {/* <TableCell size="small">
          <UIButton
            variant="text"
            color={item.status === "active" ? "success" : "error"}
          >
            {item.status}
          </UIButton>
        </TableCell> */}
        <TableCell size="small" sx={{ cursor: 'pointer' }}>
          <Typography>
            {item?.created_at
              ? new Date(item.created_at).toLocaleDateString('en-US', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
              : '--'}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>
            {item?.role?.slice(0, 1).toUpperCase() + item?.role?.slice(1) ||
              '-'}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Stack direction={'row'} gap={1} alignItems={'center'}>
            <Tooltip
              title={`Status: ${
                item?.status === 'active' ? 'Active' : 'Inactive'
              }`}
              arrow
              placement="top"
            >
              {isLoading[0] && isLoading[1] === item?.id ? (
                <Stack alignItems={'center'} width={'40px'}>
                  <CircularProgress size={22} />
                </Stack>
              ) : (
                <UISwitch
                  checked={item?.status === 'active'}
                  onChange={(e) => {
                    handleStatusChange(e, item?.id)
                  }}
                />
              )}
            </Tooltip>
            <Tooltip title="Edit" arrow placement="top">
              <IconButton
                onClick={() => {
                  router.push(`/admin/users/create-user/${item?.id}`)
                }}
              >
                <Edit />
              </IconButton>
            </Tooltip>
          </Stack>
        </TableCell>
      </TableRow>
    )
  }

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

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Heading */}
      <Stack direction={'row'} justifyContent={'space-between'}>
        <Typography variant="h4" fontWeight={'bold'}>
          Users
        </Typography>
        <Button
          variant="contained"
          onClick={() => router.push('/admin/users/create-user')}
        >
          Create User
        </Button>
      </Stack>

      <SectionWrapper>
        <Stack
          data-role="header"
          width={'100%'}
          direction={'row'}
          flexWrap={'wrap'}
          // justifyContent={'space-between'}
          // columnGap={'10px'}
          rowGap={1}
          py={2}
          alignItems={'center'}
        >
          <Grid2 container spacing={2}>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <InputField
                label="Search"
                placeholder="Search"
                // sx={{ maxWidth: '200px' }}
                size="small"
                onChange={(e) => {
                  debounce(() => {
                    setSearch(e.target.value)
                  }, 1000)()
                }}
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <InputField
                label="Role"
                // sx={{ width: { xs: '110px', md: '200px' } }}
                size="small"
                type="select"
                value={role}
                placeholder="Select Role"
                options={selectOptions[user?.role]}
                onChange={(e) => {
                  setRole(e.target.value)
                }}
              />
            </Grid2>
            <Grid2 item size={{ xs: 12, sm: 6, md: 3 }}>
              <InputField
                label="Status"
                // sx={{ width: { xs: '110px', md: '200px' } }}
                size="small"
                type="select"
                value={status}
                placeholder="Select Status"
                options={selectOptions['status']}
                onChange={(e) => {
                  setStatus(e.target.value)
                }}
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
            thContent={transactionsThLabels.map((value, i) => (
              <TableCell
                key={i}
                sx={{
                  borderColor: 'rgba(232, 232, 232, 1)',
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
            totalPages={admins?.extra?.totalPages}
            isLoading={isLoading.fetchingAdmins}
            isContent={admins?.details?.length}
            callBack={setPage}
          >
            {admins?.details?.map((item, i) => {
              return (
                <Fragment key={i}>
                  <RenderRow
                    item={item}
                    i={i}
                    handleStatusChange={handleStatusChange}
                    isLoading={isLoading.updatingStatus}
                  />
                </Fragment>
              )
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default TransactionsPage
