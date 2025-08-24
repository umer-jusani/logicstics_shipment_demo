'use client'
import { useUI } from '@/shared/centralizeManagement/context/GlobalUIContext'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Grid,
  Stack,
  TableCell,
  Typography,
} from '@mui/material'
import { useSearchParams } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'


const orderItemsThLabels = [
  'Order Id',
  'Shipment Id',
  "Product Quantity",
  "Product Name",
  "Brand",
]


const OrderDetailsAccordion = () => {
  //   let order = mockOrder
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id');
  const [order, setOrderData] = useState(null)
  const { toggleLoader } = useUI();
  const [orderItems, setOrderItems] = useState([])
  const [loading, setLoading] = useState(true)

  const getOrderData = async () => {
    setLoading(true)
    toggleLoader(); // Show loader
    try {
      const { data: responsedata } = await ApiManager({
        path: `orders/${orderId}`,
        method: 'get',
      })
      setOrderData(responsedata ?? {})
      setOrderItems(responsedata?.order_items ?? [])
    } catch (error) {
      console.log(error, 'error')
    } finally {
      toggleLoader(); // Hide loader
      setLoading(false)
    }

  }

  useEffect(() => {
    getOrderData()
  }, [])

  if (!orderId || !order) {
    return null
  }

  const renderRow = (item, index) => (
    <StyledTableRow key={index}>
      <TableCell size="small">
        <Typography>{item?.order_id}</Typography>
      </TableCell>
      <TableCell
        size="small"
      >
        <Typography variant="body1">{item?.shipment_id ?? "-"}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{'$' + item?.product_quantity ?? "-"}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product?.name ?? "-"}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product?.brand ?? "-"}</Typography>
      </TableCell>
    </StyledTableRow>
  )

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
                <Typography>{order?.status}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Total Price:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order?.total_price}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">No of Products:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order?.order_items?.length}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Delivery Time:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>
                  {new Date(order?.delivery_time).toLocaleString()}
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Created At:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>
                  {new Date(order?.created_at).toLocaleString()}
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
                <Typography>{order?.customer?.name}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Email:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order?.customer?.email}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Phone:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order?.customer?.phone_number}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Address:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order?.customer?.address}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">City:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order?.customer?.city}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography fontWeight="medium">Payment Method:</Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography>{order?.customer?.payment_method}</Typography>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>


      </Box>
      {/* Order Items Accordion */}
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
          <Typography variant="h5" fontWeight="bold">
           Order Items
          </Typography>
          {/* <SelectBox
              initValue={""}
              label={'Brands'}
              size="small"
              items={BrandOptions}
              handleChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))}
              minWidth="240px"
            />
            <SelectBox
              initValue={""}
              label={'Status'}
              size="small"
              items={orderStatus}
              handleChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              minWidth="240px"
            /> */}
        </Stack>

        <Stack data-role="content">
          <TableContainer
            sx={{ whiteSpace: 'noWrap' }}
            thContent={orderItemsThLabels.map((value, i) => (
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
            spanTd={orderItemsThLabels.length}
            page={orderItems?.current_page}
            totalPages={orderItems?.last_page}
            // callBack={setPage}
            isLoading={loading}
            isContent={orderItems?.length}
          >
            {orderItems?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default OrderDetailsAccordion
