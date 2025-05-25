'use client'
import { DeleteIcon, EditIcon, RemoveRedEyeIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import {
  BrandOptions,
  FLOW_SPACER,
  orderStatus,
  status,
} from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import ConfirmationModal from '@/shared/pure-components/ConfirmationModel/ConfirmationModel'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import { Chip, IconButton, Stack, TableCell, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'

const transactionsThLabels = [
  'Customer Name',
  'Customer Address',
  'City',
  'Phone Number',
  'email',
  'Status',
  'Product Name',
  'Product Price',
  'Brand',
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

const TendersPage = () => {
  const router = useRouter()
  const { showToast } = useToast()
  const [search, setSearch] = useState('')
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [deleteData, setDelete] = useState({
    modal: false,
    itemId: null,
  })
  const [filters, setFilters] = useState({
    status: null,
    brand: null,
  })

  const filteredTenders = fakeTenders.filter((tender) =>
    tender.title.toLowerCase().includes(search.toLowerCase())
  )

  const toggleConfirmationModal = (ele) => {
    setDelete((prev) => ({
      ...prev,
      modal: !prev.modal,
      itemId: ele?.id ?? null,
    }))
  }

  async function getOrderData() {
    ;``
    try {
      const { data: responsedata } = await ApiManager({
        path: `orders?limit=10&page=${page}`,
        method: 'get',
        params: {
          limit: 10,
          page: page,
          ...filters,
        },
      })

      setData(responsedata || [])
    } catch (error) {
      console.log(error, 'errors')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getOrderData()
  }, [page, filters])

  const handleDeleteOrder = async () => {
    if (!deleteData?.itemId) return
    setLoading(true)
    try {
      const { data: responsedata } = await ApiManager({
        path: `orders/${deleteData.itemId}`,
        method: 'delete',
      })

      let filteredData = data.data?.filter(
        (ele) => ele?.id !== deleteData?.itemId
      )
      setData((prev) => ({
        ...prev,
        data: filteredData,
      }))
      showToast('Order Deleted Successfully', 'success')

      // data.filter
    } catch (error) {
      console.log(error)
    } finally {
      toggleConfirmationModal()
      setLoading(false)
    }
  }

  const renderRow = (item, index) => (
    <StyledTableRow key={index}>
      <TableCell
        size="small"
        sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
      >
        <Typography variant="body1">{item.customer?.name}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{'$' + item?.customer?.address}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.customer?.city}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.customer?.phone_number}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.customer?.email}</Typography>
      </TableCell>
      <TableCell size="small">
        <Chip
          label={status[item?.status]?.label}
          sx={{
            textTransform: 'capitalize',
            bgcolor: status[item?.status]?.color,
          }}
        />
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product?.name}ss</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product?.price}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product?.brand}</Typography>
      </TableCell>
      <TableCell size="small">
        <IconButton
          onClick={() => {
            router.push(
              `/admin/orders/view/${item?.id}?item=${JSON.stringify(item)}`
            )
          }}
        >
          <RemoveRedEyeIcon color="primary" />
        </IconButton>
        <IconButton
          onClick={() => {
            router.push(`/admin/orders/create?item=${JSON.stringify(item)}`)
          }}
        >
          <EditIcon color="primary" />
        </IconButton>
        <IconButton onClick={() => toggleConfirmationModal(item)}>
          <DeleteIcon color="primary" />
        </IconButton>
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
          <SelectBox
            label={'Brands'}
            size="small"
            items={BrandOptions}
            handleChange={(e) => setFilters(prev => ({...prev, brand: e.target.value}))}
            minWidth="240px"
          />
          <SelectBox
            // initValue={item?.product?.category}
            // name={'product_category'}
            // control={control}
            label={'Status'}
            size="small"
            items={orderStatus}
            handleChange={(e) => setFilters(prev => ({...prev, status: e.target.value}))}
            minWidth="240px"
          />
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
            page={data?.current_page}
            totalPages={data?.last_page}
            callBack={setPage}
            isLoading={loading}
            isContent={data?.data?.length}
          >
            {data?.data?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>

      {/* Confirmation Modal */}
      <ConfirmationModal
        isLoading={loading}
        close={toggleConfirmationModal}
        open={deleteData.modal}
        callBack={handleDeleteOrder}
      />
    </Stack>
  )
}

export default TendersPage
