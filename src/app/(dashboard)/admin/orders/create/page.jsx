'use client'

import { FLOW_SPACER } from '@/shared/constant/constant'
import InputField from '@/shared/form-control/InputField'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import { Grid2, Stack, Typography } from '@mui/material'
import React from 'react'
import { names } from '../../../../../../.next/server/edge/chunks/_570db516._'
import SelectBox from '@/shared/form-control/select-box'
import UIDatePicker from '@/shared/form-control/DatePicker'
import { useForm } from 'react-hook-form'
import ApiManager from '@/shared/hoc/useApiManager'
import { PaidIcon } from '@mui/icons-material/Paid'
import { useToast } from '@/shared/context/ToastContext'
import { useRouter } from 'next/navigation'

const options = [
  {
    label: 'Cash On Delivery (cod)',
    value: 'cash_on_delivery',
  },
]

const CreateOrders = () => {
  const { showToast } = useToast();
  const router = useRouter()
  const {
    control,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm()

  async function handleCreateOrder(data) {
    try {
      const { data: responsedata } = await ApiManager({
        path: 'orders',
        method: 'post',
        params: data,
      })

      showToast('Order Created Successfully', 'success');
      router.push("/admin/orders")
    } catch (error) {
      console.log(errors, 'errors')
      showToast('Failed to Create Order', 'error')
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
            name={'product_category'}
            control={control}
            label={'Vendors'}
            size="small"
            items={options}
            minWidth="100%"
          />
        </Grid2>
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
            <UIButton type="submit" isLoading={isLoading}>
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
