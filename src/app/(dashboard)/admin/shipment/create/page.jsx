'use client'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { BrandOptions, FLOW_SPACER } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import {
  Checkbox,
  Chip,
  Grid2,
  Stack,
  TableCell,
  Typography
} from '@mui/material'
import dayjs from 'dayjs'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { Fragment, useEffect, useReducer, useState } from 'react'
import { useForm } from 'react-hook-form'

const transactionsThLabels = [
  'Select',
  'Image',
  'Order Id',
  "Product Quantity",
  'Variant Id',
  'Brand',
  'Product Name',
  'Variant',
  'Product Price',
  'Product Cost',
]

const label = { inputProps: { 'aria-label': 'Checkbox demo' } }

const initialState = {
  selOrders: [],
  page: 1,
  data: { data: [], total: 0 },
  loading: true,
  btnLoading: false,
}

function reducer(state, action) {
  switch (action.type) {
    case 'SET_ORDERS':
      return { ...state, selOrders: action.payload }
    case 'SET_DATA':
      return { ...state, data: action.payload }
    case 'SET_PAGE':
      return { ...state, page: action.payload }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_BTN_LOADING':
      return { ...state, btnLoading: action.payload }
    default:
      return state
  }
}

const CreateShipments = () => {
  const { showToast } = useToast()
  const router = useRouter()
  // states
  const [state, dispatch] = useReducer(reducer, initialState)
  const { selOrders, page, data, loading, btnLoading } = state
  // edit
  const searchParams = useSearchParams()
  const itemParam = searchParams?.get('id')
  const editItemId = itemParam ? JSON.parse(decodeURIComponent(itemParam)) : null
  const [editItem, setEditItem] = useState(null)
  // form
  const { control, handleSubmit, reset, watch } = useForm({
    defaultValues: {
      brand: BrandOptions[1].value,
      shipment_quantity: null,
      price: null,
      arriving_time_date: null,
      shipment_description: null,
    }
  })
  // total
  const allSelected = selOrders.length === data.data.length
  const selectedOrdersTotal = selOrders.reduce(
    (acc, order) => acc + parseFloat((order.variant?.product_cost || 0) * order?.product_quantity || 0),
    0
  )

  console.log(selOrders, 'selOrders')

  async function getOrderData(editOrderItems = []) {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const { data: responsedata } = await ApiManager({
        path: `order-item`,
        method: 'get',
        params: {
          limit: 10,
          page: page,
          brand: watch('brand') || null,
          // status: 'Pending',
        },
      })
      console.log(editItem?.order_items, 'reseditItem?.order_itemsponsedata')
      dispatch({ 
        type: 'SET_DATA', 
        payload: editOrderItems.length > 0 
          ? { 
              ...responsedata?.data, 
              data: [
                ...(responsedata?.data?.data || []), 
                ...(editOrderItems || [])
              ]
            } 
          : responsedata?.data 
      })
    } catch (error) {
      console.log(error)
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  async function fetchEditItem() {
    try {
      const { data: responsedata } = await ApiManager({
        path: `shipments/${editItemId}`,
        method: 'get',
      })

      setEditItem(responsedata)

      reset({
        brand: responsedata?.brand,
        shipment_charges: responsedata?.shipment_charges,
        arriving_time_date: responsedata?.arriving_time_date
          ? dayjs(responsedata.arriving_time_date)
          : null,
        shipment_description: responsedata?.shipment_description,
      })

      dispatch({ type: 'SET_ORDERS', payload: responsedata?.order_items || [] });
      getOrderData(responsedata?.order_items || [])
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    if (!editItemId) return
    fetchEditItem()
  }, [])

  useEffect(() => {
    if (editItem) return
    getOrderData()

    return () => {
      if (!editItem?.brand) return;
      if (watch('brand') && (editItem?.brand == watch('brand'))) return dispatch({ type: 'SET_ORDERS', payload: editItem?.order_items || [] });
      if (watch('brand') && (editItem?.brand !== watch('brand'))) return dispatch({ type: 'SET_ORDERS', payload: [] });
    }
  }, [page, watch('brand') ? watch('brand') : null])

  function handleSelectOrder(order) {
    const isSelected = selOrders.some((item) => item.id === order.id)
    const updatedOrders = isSelected
      ? selOrders.filter((item) => item.id !== order.id)
      : [...selOrders, order]
    dispatch({ type: 'SET_ORDERS', payload: updatedOrders })
  }

  function handleSelectAll() {
    const updated = allSelected ? [] : data.data || []
    dispatch({ type: 'SET_ORDERS', payload: updated })
  }

  const renderRow = (item, index) => (
    <StyledTableRow key={index} onClick={() => handleSelectOrder(item)}>
      <TableCell size="small">
        <Checkbox
          checked={selOrders.some((order) => order.id === item.id)}
          {...label}
          onClick={(e) => {
            e.stopPropagation()
            handleSelectOrder(item)
          }}
        />
      </TableCell>
      <TableCell>
        <Image 
          src={(item?.product?.images?.[0]?.image_path || item?.product?.images[0]?.image) } 
          alt={item?.product?.name || 'Product'} 
          width={50} 
          height={50} 
        />
      </TableCell>
      <TableCell>
        <Typography>{item?.order_id}</Typography>
      </TableCell>
      <TableCell>
        <Typography>{item?.product_quantity}</Typography>
      </TableCell>
      <TableCell>
        <Typography>{item?.variant_id}</Typography>
      </TableCell>
      <TableCell>
        <Typography>{item?.product?.brand}</Typography>
      </TableCell>
      <TableCell>
        <Typography>{item?.product?.name}</Typography>
      </TableCell>
      <TableCell>
        <Typography>{item?.variant?.name}</Typography>
      </TableCell>
      <TableCell>
        <Typography>{item?.variant?.product_price}</Typography>
      </TableCell>
      <TableCell>
        <Typography>{item?.variant?.product_cost || 0}</Typography>
      </TableCell>
    </StyledTableRow>
  )

  async function handleCreateShipment(data) {
    dispatch({ type: 'SET_BTN_LOADING', payload: true });
    const path = editItemId ? `shipments/${editItemId}` : 'shipments'
    const method = editItemId ? 'patch' : 'post'
    try {
      await ApiManager({
        path,
        method,
        params: {
          ...data,
          total_price_variant: selectedOrdersTotal,
          order_items: selOrders.map((item) => item.id),
          shipment_quantity: selOrders.length,
          ...(editItem && { shipment_id: editItem?.id })
        },
      })
      showToast(editItem ? 'Shipment Updated Successfully' : 'Shipment Created Successfully', 'success')
      router.push('/admin/shipment')
    } catch (error) {
      console.log(error)
      showToast(editItem ? 'Failed to Create Shipment' : 'Failed to Update Shipment', 'error')
    } finally {
      dispatch({ type: 'SET_BTN_LOADING', payload: false })
    }
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Back Button */}
      <BackButton />

      {/* Heading */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        justifyContent={'space-between'}
      >
        <Typography
          variant="h4"
          fontWeight={'bold'}
          sx={{ textWrap: 'nowrap' }}
        >
          {editItemId ? "Update" : "Create"} Shipment
        </Typography>
        <Chip
          label={`Select Order (${selOrders?.length})`}
          size="medium"
          color="primary"
          variant=""
          sx={{
            color: 'white',
            textTransform: 'capitalize',
          }}
        />
      </Stack>

      {/* Forms */}
      <Grid2
        container
        spacing={2}
        component={'form'}
        onSubmit={handleSubmit(handleCreateShipment)}
      >
        <Grid2 item size={6}>
          <SelectBox
            control={control}
            name={'brand'}
            label={'Brands'}
            size="small"
            items={BrandOptions}
            initValue={editItem?.brand || ''}
            minWidth="100%"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            control={control}
            name={'shipment_charges'}
            label="Shipment Charges"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <UIDatePicker
            disablePast={false}
            label={'Arriving Time'}
            control={control}
            name="arriving_time_date"
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            control={control}
            name={'shipment_description'}
            label="Description"
            size="small"
            min={6}
            multiline={true}
            minRows={6}
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={12}>
          <Stack gap={2} direction="column" alignItems="flex-end" mt={1}>
            {/* Subtotal Display */}
            {selOrders.length > 0 && (
              <Stack
                direction="row"
                alignItems="center"
                gap={1}
                sx={{
                  backgroundColor: 'grey.100',
                  px: 3,
                  py: 1.5,
                  borderRadius: 1,
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Typography variant="subtitle1" color="text.secondary">
                  Subtotal:
                </Typography>
                <Typography variant="h6" color="primary.main" fontWeight="bold">
                  {selectedOrdersTotal.toFixed(2)}
                </Typography>
              </Stack>
            )}

            {/* Buttons */}
            <Stack direction="row" gap={2}>
              <UIButton variant="outlined" sx={{ color: 'primary.main' }}>
                Cancel
              </UIButton>
              <UIButton
                type="submit"
                isLoading={btnLoading}
                disabled={!selOrders?.length}
              >
                {editItemId ? "Update" : "Create"}
              </UIButton>
            </Stack>
          </Stack>
        </Grid2>
      </Grid2>

      {/* TabLeContainer */}
      <SectionWrapper>
        <Stack
          py={{ md: 1, xs: 2 }}
          data-role="header"
          width={'100%'}
          direction={'row'}
          gap={2}
          flexWrap="wrap"
          alignItems={'center'}
          justifyContent="space-between"
        >
          <Typography
            variant="h4"
            fontWeight={'bold'}
            sx={{ textWrap: 'nowrap' }}
          >
            Pending Orders
          </Typography>

          {data?.data?.length > 0 && (
            <Stack direction="row" alignItems="center" gap={1}>
              <Checkbox
                checked={allSelected}
                indeterminate={selOrders.length > 0 && !allSelected}
                onChange={handleSelectAll}
                {...label}
              />
              <Typography variant="body1">
                {allSelected ? 'Deselect All' : 'Select All'}
              </Typography>
            </Stack>
          )}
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
            callBack={(e) => dispatch({ type: 'SET_PAGE', payload: e })}
            isLoading={loading}
            isContent={data?.data?.length}
          >
            {data?.data?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default CreateShipments
