'use client'

import { FLOW_SPACER } from '@/shared/constant/constant'
import InputField from '@/shared/form-control/InputField'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import { Grid2, Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { names } from '../../../../../../.next/server/edge/chunks/_570db516._'
import SelectBox from '@/shared/form-control/select-box'
import UIDatePicker from '@/shared/form-control/DatePicker'
import { useForm } from 'react-hook-form'
import ApiManager from '@/shared/hoc/useApiManager'
import { PaidIcon } from '@mui/icons-material/Paid'
import { useToast } from '@/shared/context/ToastContext'
import { useRouter, useSearchParams } from 'next/navigation'
import dayjs from 'dayjs'

const options = [
  {
    label: 'Cash On Delivery (cod)',
    value: 'cash_on_delivery',
  },
]

const orderStatus = [
  {
    label: 'Pending',
    value: 'Pending',
  },
  {
    label: 'In Progress',
    value: 'In Progress',
  },
  {
    label: 'Cancelled',
    value: 'Cancelled',
  },
  {
    label: 'Completed',
    value: 'Completed',
  },
]

const CreateOrders = () => {
  const { showToast } = useToast()
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const item = searchParams && JSON.parse(searchParams?.get('item'))

  // This will be logged on the server during the initial render
  // and on the client on subsequent navigations.
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  useEffect(() => {
    if (!item) return

    reset({
      customer_name: item?.customer?.name,
      customer_address: item?.customer?.address,
      customer_city: item?.customer?.city,
      customer_payment_method: item?.customer?.payment_method,
      customer_phone_number: item?.customer?.phone_number,
      customer_email: item?.customer?.email,
      product_name: item?.product?.name,
      product_price: item?.product?.price,
      product_quantity: item?.product_quantity,
      status: item?.status,
      product_category: item?.product?.category,
      delivery_time: item?.delivery_time ? dayjs(item.delivery_time) : null,
      product_description: item?.product?.description,
    })
  }, [])

  async function handleCreateOrder(data) {
    setLoading(true)
    const path = item ? `orders/${item.id}` : 'orders'
    const method = item ? 'patch' : 'post'
    try {
      const { data: responsedata } = await ApiManager({
        path,
        method,
        params: data,
      })

      showToast(
        item ? 'Order Updated Successfully' : 'Order Created Successfully',
        'success'
      )
      router.push('/admin/orders')
    } catch (error) {
      console.log(errors, 'errors')
      showToast(
        item ? 'Failed to Update Order' : 'Failed to Create Order',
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
          Create Orders
        </Typography>
      </Stack>

      {/* Forms */}
      <Grid2
        container
        spacing={2}
        component={'form'}
        onSubmit={handleSubmit(handleCreateOrder)}
      >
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
        <Grid2 item size={6}>
          <InputField
            name="product_name"
            control={control}
            label="Product Name"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="product_price"
            control={control}
            label="Product Price"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="product_quantity"
            control={control}
            label="Product Quantity"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <SelectBox
            initValue={item?.product?.category}
            name={'product_category'}
            control={control}
            label={'Vendors'}
            size="small"
            items={options}
            minWidth="100%"
          />
        </Grid2>
        {item ? (
          <Grid2 item size={6}>
            <SelectBox
              name={'status'}
              initValue={item?.status}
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
            name="delivery_time"
            label={'Delivery Time'}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="product_description"
            control={control}
            label="Product Description"
            size="small"
            min={6}
            multiline={true}
            minRows={6}
            sx={{ backgroundColor: 'white' }}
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

      {/* <SectionWrapper>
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
          // page={page}
          // totalPages={totalPage}
          // callBack={loadMore}
          // isLoading={loading}
          // isContent={transactions?.length}
        >
          {fakeTenders?.map((item, i) => {
            return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
          })}
        </TableContainer>
      </Stack>
    </SectionWrapper> */}
    </Stack>
  )
}

export default CreateOrders
