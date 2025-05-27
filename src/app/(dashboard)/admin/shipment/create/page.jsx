'use client'

import { RemoveRedEyeIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { BrandOptions, FLOW_SPACER } from '@/shared/constant/constant'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import {
  Checkbox,
  Chip,
  Grid2,
  IconButton,
  Stack,
  TableCell,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { Fragment, useState } from 'react'

const transactionsThLabels = [
  'Select',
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

let data = [
  {
    id: 22,
    customer_id: 30,
    product_id: 26,
    product_quantity: 394,
    delivery_time: '2025-05-29 19:00:00',
    shipment_id: null,
    status: 'Pending',
    created_at: '2025-05-25T15:37:38.000000Z',
    updated_at: '2025-05-25T15:37:38.000000Z',
    deleted_at: null,
    customer: {
      id: 30,
      name: 'gusen@mailinator.com',
      address: 'haqisiz@mailinator.com',
      city: 'lejys@mailinator.com',
      phone_number: '180',
      email: 'romyhido@mailinator.com',
      payment_method: 'husenowuq@mailinator.com',
      created_at: '2025-05-25T15:37:38.000000Z',
      updated_at: '2025-05-25T15:37:38.000000Z',
      deleted_at: null,
    },
    product: {
      id: 26,
      name: 'gize@mailinator.com',
      description: 'Qui sed mollitia mag',
      price: '352.00',
      category: 'cash_on_delivery',
      created_at: '2025-05-25T15:37:38.000000Z',
      updated_at: '2025-05-25T15:37:38.000000Z',
      deleted_at: null,
    },
    shipment: null,
  },
  {
    id: 23,
    customer_id: 30,
    product_id: 26,
    product_quantity: 394,
    delivery_time: '2025-05-29 19:00:00',
    shipment_id: null,
    status: 'Pending',
    created_at: '2025-05-25T15:37:38.000000Z',
    updated_at: '2025-05-25T15:37:38.000000Z',
    deleted_at: null,
    customer: {
      id: 30,
      name: 'gusen@mailinator.com',
      address: 'haqisiz@mailinator.com',
      city: 'lejys@mailinator.com',
      phone_number: '180',
      email: 'romyhido@mailinator.com',
      payment_method: 'husenowuq@mailinator.com',
      created_at: '2025-05-25T15:37:38.000000Z',
      updated_at: '2025-05-25T15:37:38.000000Z',
      deleted_at: null,
    },
    product: {
      id: 26,
      name: 'gize@mailinator.com',
      description: 'Qui sed mollitia mag',
      price: '352.00',
      category: 'cash_on_delivery',
      created_at: '2025-05-25T15:37:38.000000Z',
      updated_at: '2025-05-25T15:37:38.000000Z',
      deleted_at: null,
    },
    shipment: null,
  },
]

const status = {
  Pending: { label: 'Pending', color: 'warning.light' },
  Completed: { label: 'Completed', color: 'success.light' },
  Cancelled: { label: 'Cancelled', color: 'error.light' },
}

const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const CreateShipments = () => {
  const [selOrders, setOrders] = useState([]);
  const router = useRouter();
  const selectedOrdersTotal = data
    .filter(order => selOrders.includes(order.id))
    .reduce((acc, order) => acc + parseFloat(order.product?.price || 0), 0);

  const allSelected = selOrders.length === data.length;

  function handleSelectOrder(id) {
    setOrders((prev) => {
      let isHave = prev.includes(id)

      if (isHave) {
        return prev.filter((ele) => ele !== id)
      } else {
        return [...prev, id]
      }
    })
  }

  function handleSelectAll() {
    if (allSelected) {
      setOrders([]);
    } else {
      setOrders(data.map(item => item.id));
    }
  }

  const renderRow = (item, index) => (
    <StyledTableRow key={index} onClick={() => handleSelectOrder(item.id)}>
      <TableCell size="small">
        <Checkbox 
          checked={selOrders.includes(item.id)} 
          {...label} 
          onClick={(e) => {
            e.stopPropagation();
            handleSelectOrder(item.id);
          }} 
        />
      </TableCell>
      <TableCell size="small">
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
        <Typography>{item?.product?.name}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product?.price}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product?.brand}</Typography>
      </TableCell>
      <TableCell size="small">
        <IconButton
          onClick={(e) => {
            e.stopPropagation();
            router.push(
              `/admin/orders/view/${item?.id}?item=${JSON.stringify(item)}`
            )
          }}
        >
          <RemoveRedEyeIcon color="primary" />
        </IconButton>
      </TableCell>
    </StyledTableRow>
  )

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
        <Chip
          label={`Select Order (${selOrders?.length})`}
          size='medium'
          color="primary"
          variant=''
          sx={{
            color: "white",
            textTransform: 'capitalize',
          }}
        />
      </Stack>

      {/* Forms */}
      <Grid2 container spacing={2}>
        <Grid2 item size={6}>
          <SelectBox
            label={'Brands'}
            size="small"
            items={BrandOptions}
            minWidth="100%"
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
          <InputField
            label="Shipment Cost"
            size="small"
            type="number"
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
          <UIDatePicker label={'Arriving Time'} />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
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
                  borderColor: 'divider'
                }}
              >
                <Typography variant="subtitle1" color="text.secondary">
                  Subtotal:
                </Typography>
                <Typography
                  variant="h6"
                  color="primary.main"
                  fontWeight="bold"
                >
                  {selectedOrdersTotal.toFixed(2)}
                </Typography>
              </Stack>
            )}

            {/* Buttons */}
            <Stack direction="row" gap={2}>
              <UIButton variant="outlined" sx={{ color: 'primary.main' }}>
                Cancel
              </UIButton>
              <UIButton type="submit" disabled={!selOrders?.length}>Submit</UIButton>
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
          
          {data.length > 0 && (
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
            page={1}
            isContent={4}
          >
            {data?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default CreateShipments