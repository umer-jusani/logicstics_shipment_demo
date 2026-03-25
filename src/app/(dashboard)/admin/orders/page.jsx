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
import SelectBox from '@/shared/form-control/select-box'
import UIButton from '@/shared/pure-components/button/button'
import ConfirmationModal from '@/shared/pure-components/ConfirmationModel/ConfirmationModel'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import { Chip, IconButton, Stack, TableCell, Tooltip, Typography } from '@mui/material'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'
import { demoOrders } from '@/demo/demoData'

const transactionsThLabels = [
  'Order No',
  'Customer Name',
  'Customer Address',
  'City',
  'Phone Number',
  'email',
  'Status',
  'Total Price',
  'Action',
]

const TendersPage = () => {
  const router = useRouter()
  const { showToast } = useToast()
  const [data, setData] = useState({ data: [], current_page: 1, last_page: 1 })
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [deleteData, setDelete] = useState({
    modal: false,
    itemId: null,
  })
  const [filters, setFilters] = useState({
    status: '',
    brand: '',
  })

  const toggleConfirmationModal = (ele) => {
    setDelete((prev) => ({
      ...prev,
      modal: !prev.modal,
      itemId: ele?.id ?? null,
    }))
  }

  async function getOrderData() {
    setLoading(true)
    const perPage = 10
    const filtered = demoOrders.filter((order) => {
      const statusOk = !filters.status ? true : order.status === filters.status
      const brandOk = !filters.brand ? true : order.brand === filters.brand
      return statusOk && brandOk
    })

    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage))
    const nextPage = Math.min(page, totalPages)
    const start = (nextPage - 1) * perPage
    const paginated = filtered.slice(start, start + perPage)

    setData({
      data: paginated,
      current_page: nextPage,
      last_page: totalPages,
    })
    setLoading(false)
  }

  useEffect(() => {
    getOrderData()
  }, [page, filters])

  const handleDeleteOrder = async () => {
    if (!deleteData?.itemId) return
    setLoading(true)
    let filteredData = data.data?.filter((ele) => ele?.id !== deleteData?.itemId)
    setData((prev) => ({
      ...prev,
      data: filteredData,
    }))
    showToast('Order Deleted Successfully', 'success')
    toggleConfirmationModal()
    setLoading(false)
  }

  const renderRow = (item, index) => (
    <StyledTableRow key={index}>
      <TableCell size="small">
        <Typography>{item?.id}</Typography>
      </TableCell>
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
            fontWeight: 'medium',
            bgcolor: status[item?.status]?.color,
          }}
        />
      </TableCell>

      <TableCell size="small">
        <Typography>{item?.total_price}</Typography>
      </TableCell>

      <TableCell size="small">
        <IconButton
          onClick={() => {
            router.push(`/admin/orders/view?id=${item?.id}`)
          }}
        >
          <RemoveRedEyeIcon color="primary" />
        </IconButton>
        <IconButton
          onClick={() => {
            router.push(`/admin/orders/create?id=${item?.id}`)
          }}
        >
          <EditIcon color="primary" />
        </IconButton>
        {item?.status != 'In Progress' ? (
          <IconButton onClick={() => toggleConfirmationModal(item)}>
            <DeleteIcon color="primary" />
          </IconButton>
        ) : (
          <Tooltip title="You cannot delete an order that is in progress">
            <IconButton >
              <DeleteIcon color="disabled" />
            </IconButton>
          </Tooltip>
        )}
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
            initValue={''}
            label={'Brands'}
            size="small"
            items={BrandOptions}
            handleChange={(e) =>
              setFilters((prev) => ({ ...prev, brand: e.target.value }))
            }
            minWidth="240px"
          />
          <SelectBox
            initValue={''}
            label={'Status'}
            size="small"
            items={orderStatus}
            handleChange={(e) =>
              setFilters((prev) => ({ ...prev, status: e.target.value }))
            }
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
