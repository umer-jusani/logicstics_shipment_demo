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

const options = [
  {
    label: 'Cash On Delivery (cod)',
    value: 'cash_on_delivery',
  },
]

const CreateOrders = () => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm()

  function handleCreateOrder(data) {
    console.log('data', data)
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
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="customer_address"
            control={control}
            label="Customer Address"
            size="small"
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="phone_number"
            control={control}
            label="Phone Number"
            size="small"
            type="number"
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="email"
            control={control}
            label="Email"
            size="small"
            type="email"
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="product_name"
            control={control}
            label="Product Name"
            size="small"
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="product_price"
            control={control}
            label="Product Price"
            size="small"
            type="number"
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            name="product_quantity"
            control={control}
            label="Product Quantity"
            size="small"
            type="number"
          />
        </Grid2>
        <Grid2 item size={6}>
          <SelectBox
            name={'vendors'}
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
            name="Delivery Time"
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
          />
        </Grid2>

        <Grid2 item size={12}>
          <Stack gap={2} direction={'row'} justifyContent={'flex-end'} mt={4}>
            <UIButton variant="outlined" sx={{ color: 'primary.main' }}>
              Cancel
            </UIButton>
            <UIButton type="submit">Submit</UIButton>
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
