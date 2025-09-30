'use client'
import { DeleteIcon, EditIcon, RemoveRedEyeIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import { IconButton, Stack, TableCell, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'
import { useToast } from '@/shared/context/ToastContext'
import ConfirmationModal from '@/shared/pure-components/ConfirmationModel/ConfirmationModel'

const transactionsThLabels = [
  "Shipment Id",
  'Brand',
  'Shipment Charges',
  'Shipment Description',
  'Total Price Variant',
  'Shipment Quantity',
  "No of Orders",
  'Arriving Time',
  'Created At',
  'Action',
]

const TendersPage = () => {
  const router = useRouter()
  const [data, setData] = useState({})
  const { showToast } = useToast()
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [deleteData, setDelete] = useState({
    modal: false,
    itemId: null,
  })

  async function getShipmentsData() {
    setLoading(true)
    try {
      const { data: responsedata } = await ApiManager({
        path: `shipments`,
        method: 'get',
        params: {
          limit: 10,
          page: page,
        },
      })

      setData(responsedata || {})
    } catch (error) {
      console.log(error, 'errors')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getShipmentsData()
  }, [page])

  const toggleConfirmationModal = (ele) => {
    setDelete((prev) => ({
      ...prev,
      modal: !prev.modal,
      itemId: ele?.id ?? null,
    }))
  }

  async function handleDeleteShipment() {
    if (!deleteData?.itemId) return
    setLoading(true)
    try {
      const { data: responsedata } = await ApiManager({
        path: `shipments/${deleteData.itemId}`,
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
    } catch (error) {
      console.log(error)
    } finally {
      toggleConfirmationModal()
      setLoading(false)
    }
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
        <Typography>{item.brand}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.shipment_charges}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.shipment_description?.slice(0, 40)}...</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.total_price_variant}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.shipment_quantity}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.order_items?.length}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>
          {dayjs(item?.arriving_time_date).format('YYYY-MM-DD')}
        </Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{dayjs(item?.created_at).format('YYYY-MM-DD')}</Typography>
      </TableCell>
      <TableCell size="small">
        <IconButton onClick={() => {
          router.push(`/admin/shipment/view?id=${item?.id}`)
        }}>
          <RemoveRedEyeIcon color="primary" />
        </IconButton>
        <IconButton
          onClick={() => {
            router.push(
              `/admin/shipment/create?id=${item?.id}`
            )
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
          My Shipments
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <UIButton callback={() => router.push('/admin/shipment/create')}>
            Create Shipment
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
        callBack={handleDeleteShipment}
      />
    </Stack>
  )
}

export default TendersPage
