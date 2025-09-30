'use client'

import UiAutoComplete from '@/shared/components/UiAutoComplete'
import { FLOW_SPACER, orderStatus } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import { Chip, Grid2, Stack, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'

const CreateOrders = () => {
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const id = searchParams && searchParams?.get('id')
  const [selectedProducts, setSelectedProducts] = useState([])
  const [total_price, setTotalPrice] = useState(0)

  // Modal state management
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalData, setModalData] = useState(null);

  console.log(selectedProducts, 'selectedProducts')

  // Modal management functions
  const openModal = (data = null) => {
    setModalData(data)
    setIsModalOpen(true)
  }

  const closeModal = (isSuccess = false) => {
    if (!isSuccess) {
      showToast('Product not added', 'error')
    }
    setIsModalOpen(false)
    setModalData(null)
  }

  const handleModalSubmit = ({ product_quantity }) => {
    if (!product_quantity) {
      showToast('Please enter product quantity', 'error')
      return
    }
  
    const qty = Number(product_quantity)
    const price = Number(modalData?.selected_variant?.product_price || 0)
    const newProduct = { ...modalData, product_quantity: qty }
  
    setSelectedProducts((prev) => {
      const updated = [...prev, newProduct]
      const newTotal = updated.reduce(
        (sum, prod) =>
          sum +
          Number(prod?.product_quantity) *
            Number(prod?.selected_variant?.product_price || 0),
        0
      )
      setTotalPrice(newTotal)
      return updated
    })
  
    closeModal(true)
  }  

  // This will be logged on the server during the initial render
  // and on the client on subsequent navigations.
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const {
    control: modalControl,
    handleSubmit: modalHandleSubmit,
    reset: modalReset,
    formState: { errors: modalErrors },
  } = useForm()

  const getSingleOrder = async () => {
    try {
      const { data: responsedata } = await ApiManager({
        path: `orders/${id}`,
        method: 'get',
      })
      reset({
        customer_name: responsedata?.customer?.name,
        customer_address: responsedata?.customer?.address,
        customer_city: responsedata?.customer?.city,
        customer_payment_method: responsedata?.customer?.payment_method,
        customer_phone_number: responsedata?.customer?.phone_number,
        customer_email: responsedata?.customer?.email,
        delivery_time: responsedata?.delivery_time
          ? dayjs(responsedata.delivery_time)
          : null,
        status: responsedata?.status,
      })
      setSelectedProducts(responsedata?.order_items || [])
      setTotalPrice(responsedata?.total_price || 0)
    } catch (error) {
      console.log(error, 'error')
    }
  }

  useEffect(() => {
    if (!id) return
    getSingleOrder()
  }, [id])

  async function handleCreateOrder(data) {
    if (selectedProducts.length === 0) {
      showToast('Please select at least one product', 'error')
      return
    }

    setLoading(true)
    const path = id ? `orders/${id}` : 'orders'
    const method = id ? 'patch' : 'post'
    try {
      const { data: responsedata } = await ApiManager({
        path,
        method,
        params: {
          ...data,
          total_price: total_price,
          products: selectedProducts.map((product) => ({
            id: product?.id,
            quantity: product?.product_quantity,
            variant_id: product?.selected_variant
              ? product?.selected_variant?.id
              : product?.product?.id,
          })),
        },
      })

      showToast(
        id ? 'Order Updated Successfully' : 'Order Created Successfully',
        'success'
      )
      router.push('/admin/orders')
    } catch (error) {
      console.log(errors, 'errors')
      showToast(
        id ? 'Failed to Update Order' : 'Failed to Create Order',
        'error'
      )
    } finally {
      setLoading(false)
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
          {id ? 'Edit Order' : 'Create Order'}
        </Typography>

        {selectedProducts?.length > 0 && (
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
              {total_price}
            </Typography>
          </Stack>
        )}
      </Stack>

      {/* Forms */}
      <Grid2
        container
        spacing={2}
        component={'form'}
        onSubmit={handleSubmit(handleCreateOrder)}
      >
        <Grid2 item size={12}>
          <UiAutoComplete
            url="/products"
            // name="product_name"
            // control={control}
            label="Product Name"
            onChange={(e) => {
              openModal(e)
            }}
            size="small"
            style={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="customer_name"
            control={control}
            label="Customer Name"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="customer_address"
            control={control}
            label="Customer Address"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="customer_city"
            control={control}
            label="Customer City"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="customer_payment_method"
            control={control}
            label="Payment Method"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="customer_phone_number"
            control={control}
            label="Phone Number"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="customer_email"
            control={control}
            label="Email"
            size="small"
            type="email"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        {id ? (
          <Grid2 item size={6}>
            <SelectBox
              name={'status'}
              control={control}
              label={'Status'}
              size="small"
              items={orderStatus}
              minWidth="100%"
            />
          </Grid2>
        ) : null}
        <Grid2 item size={6}>
          <UIDatePicker
            control={control}
            disablePast={false}
            name="delivery_time"
            label={'Delivery Time'}
          />
        </Grid2>
        <Grid2 item size={12}>
          <Stack gap={2} direction={'row'} justifyContent={'flex-end'} mt={4}>
            <UIButton variant="outlined" sx={{ color: 'primary.main' }}>
              Cancel
            </UIButton>
            <UIButton type="submit" isLoading={loading}>
              Submit
            </UIButton>
          </Stack>
        </Grid2>
      </Grid2>

      {/*  */}
      <Stack>
        <Typography
          variant="h4"
          fontWeight={'bold'}
          sx={{ textWrap: 'nowrap' }}
        >
          Selected Products
        </Typography>

        <Stack direction="row" gap={2} mt={2} flexWrap="wrap">
          {selectedProducts?.map((product) => (
            <Chip
              label={`${product?.name || product?.product?.name} - ${
                product?.brand || product?.product?.brand
              } (${product?.product_quantity})`}
              size="medium"
              color="primary"
              variant=""
              sx={{
                color: 'white',
                textTransform: 'capitalize',
                '& .MuiChip-deleteIcon': {
                  color: 'white !important',
                },
                '& .MuiChip-deleteIcon:hover': {
                  color: 'white !important',
                },
              }}
              onDelete={() => {
                setSelectedProducts((prev) => {
                  const updated = prev.filter((p) => p.id !== product.id)
                  const newTotal = updated.reduce(
                    (sum, prod) =>
                      sum +
                      Number(prod?.product_quantity) *
                        Number(prod?.selected_variant?.product_price || 0),
                    0
                  )
                  setTotalPrice(newTotal)
                  return updated
                })
              }}
            />
          ))}
        </Stack>
      </Stack>

      {/* Modal Wrapper */}
      <ModalWrapper
        open={isModalOpen}
        onClose={closeModal}
        title="Select Quantity"
        maxWidth="sm"
        submitBtnTitle="Add"
      >
        <Grid2
          container
          spacing={2}
          component={'form'}
          onSubmit={modalHandleSubmit(handleModalSubmit)}
        >
          <Grid2 item size={12}>
            <InputField
              name="product_quantity"
              control={modalControl}
              label="Product Quantity"
              size="small"
              sx={{ backgroundColor: 'white' }}
            />
          </Grid2>
          <UIButton type="submit">Add</UIButton>
        </Grid2>
      </ModalWrapper>
    </Stack>
  )
}

export default CreateOrders
