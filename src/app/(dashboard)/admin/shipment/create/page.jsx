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

const options = [
  {
    label: 'Cash On Delivery (cod)',
    value: 'cash_on_delivery',
  },
]

const CreateShipments = () => {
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
          Create Shipment
        </Typography>
      </Stack>

      {/* Forms */}
      <Grid2 container spacing={2}>
        <Grid2 item size={6}>
          <InputField
            label="Customer Name"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            label="Customer Address"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            label="Phone Number"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            label="Email"
            size="small"
            type="email"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            label="Product Name"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            label="Product Price"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            label="Product Quantity"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <SelectBox
            label={'Vendors'}
            size="small"
            items={options}
            minWidth="100%"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <UIDatePicker />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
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
            <UIButton type="submit">Submit</UIButton>
          </Stack>
        </Grid2>
      </Grid2>
    </Stack>
  )
}

export default CreateShipments
