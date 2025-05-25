'use client'
import { FLOW_SPACER } from '@/shared/constant/constant'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import { useParams, useSearchParams } from 'next/navigation'

const mockOrder = {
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
    name: 'gusen@mailinator.com',
    address: 'haqisiz@mailinator.com',
    city: 'lejys@mailinator.com',
    phone_number: '180',
    email: 'romyhido@mailinator.com',
    payment_method: 'husenowuq@mailinator.com',
  },
  product: {
    name: 'gize@mailinator.com',
    description: 'Qui sed mollitia mag',
    price: '352.00',
    category: 'cash_on_delivery',
  },
}

const OrderDetailsAccordion = () => {
//   let order = mockOrder
  const params = useParams()
  const orderId = params.orderId
  const searchParams = useSearchParams()
    const order = searchParams && JSON.parse(searchParams?.get('item'))

  if (!orderId || !order) {
    return null
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />

      <Typography variant="h4" fontWeight="bold" sx={{ whiteSpace: 'nowrap' }}>
        Order #{orderId}
      </Typography>

      <Box>
        {/* Order Info Accordion */}
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              '& .MuiTypography-root': {
                color: 'white',
                fontWeight: 'bold',
              },
            }}
          >
            <Typography variant="h6">Order Info</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ backgroundColor: 'background.default' }}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Status:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.status}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Quantity:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.product_quantity}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Delivery Time:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>
                  {new Date(order.delivery_time).toLocaleString()}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Created At:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>
                  {new Date(order.created_at).toLocaleString()}
                </Typography>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Customer Info Accordion */}
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              '& .MuiTypography-root': {
                color: 'white',
                fontWeight: 'bold',
              },
            }}
          >
            <Typography variant="h6">Customer Info</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ backgroundColor: 'background.default' }}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Name:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.customer.name}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Email:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.customer.email}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Phone:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.customer.phone_number}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Address:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.customer.address}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">City:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.customer.city}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Payment Method:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.customer.payment_method}</Typography>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>

        {/* Product Info Accordion */}
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: 'white' }} />}
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              '& .MuiTypography-root': {
                color: 'white',
                fontWeight: 'bold',
              },
            }}
          >
            <Typography variant="h6">Product Info</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ backgroundColor: 'background.default' }}>
            <Grid container spacing={1}>
              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Name:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.product.name}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Category:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.product.category}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Description:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order.product.description}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Price:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>${order.product.price}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Total:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>
                  ${Number(order.product.price) * order.product_quantity}
                </Typography>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      </Box>
    </Stack>
  )
}

export default OrderDetailsAccordion
