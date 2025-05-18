'use client'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import InputField from '@/shared/form-control/InputField'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import { Chip, Stack, TableCell, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'


const transactionsThLabels = [
  'Customer Name',
  'Customer Address',
  'City',
  'Status',
  'Vendor',
  'Country',
  'Size',
  'Action',
]

const fakeTenders = [
  {
    id: 1,
    title: 'Build Bridge Project',
    tender_budget_amount: 500000,
    quantity: 1,
    tender_status: 'open',
    bid_deadline: dayjs().add(5, 'day').toISOString(),
    created_at: dayjs().subtract(3, 'day').toISOString(),
    dropoff_address: { country: 'USA' },
    size: { range: 'Large' },
  },
  {
    id: 2,
    title: 'Road Repair Contract',
    tender_budget_amount: 200000,
    quantity: 1,
    tender_status: 'closed',
    bid_deadline: dayjs().subtract(1, 'day').toISOString(),
    created_at: dayjs().subtract(10, 'day').toISOString(),
    dropoff_address: { country: 'Canada' },
    size: { range: 'Medium' },
  },
]

const status = {
  open: { label: 'Open', color: '#4caf50' },
  closed: { label: 'Closed', color: '#f44336' },
}

const TendersPage = () => {
  const router = useRouter()
  const [search, setSearch] = useState('')

  const handleSearchClear = () => setSearch('')

  const filteredTenders = fakeTenders.filter((tender) =>
    tender.title.toLowerCase().includes(search.toLowerCase())
  )

  async function getOrderData() {
    try {
      const { data: responsedata } = await ApiManager({
        path: 'orders',
        method: 'get',
      });



      router.push("/admin/orders")

    } catch (error) {
      console.log(errorr, 'errors')
    }
  }

  useEffect(() => {
    getOrderData();
  }, [])

  const renderRow = (item, index) => (
    <StyledTableRow key={index}>
      <TableCell
        size="small"
        sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
      >
        <Typography variant="body1">{item.title}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{'$' + item.tender_budget_amount}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item.quantity}</Typography>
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
        <Typography>{dayjs(item.created_at).format('YYYY-MM-DD')}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item.dropoff_address.country}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item.size.range}</Typography>
      </TableCell>
      <TableCell size="small">
        <UIButton
          // variant=""
          callback={() => alert(`Navigate to Tender ${item.id}`)}
        >
          View
        </UIButton>
      </TableCell>
    </StyledTableRow>
  )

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
          My Orders
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <InputField label="Search here..." size="small" name="search" />
          <UIButton
            // startIcon={<AddIcon />}
            callback={() => router.push('/admin/orders/create')}
            sx={{ px: 4 }}
          >
            Create Order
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
            page={1}
            totalPages={10}
            // callBack={loadMore}
            isLoading={false}
            isContent={10}
          >
            {fakeTenders?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default TendersPage
