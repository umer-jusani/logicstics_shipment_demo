'use client'
import { RemoveRedEyeIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER, status } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Chip,
  Grid,
  IconButton,
  Stack,
  TableCell,
  Typography,
} from '@mui/material'
import dayjs from 'dayjs'
import { useRouter, useSearchParams } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'

const transactionsThLabels = [
  'Id',
  'Order Id',
  'Product Quantity',
  'Delivery Time',
  'Status',
  'Created At',
  'Total Price',
]

const ViewShipment = () => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const shipmentId = searchParams.get('id')
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  async function getData() {
    setLoading(true)
    try {
      const { data: responsedata } = await ApiManager({
        path: `shipments/${shipmentId}`,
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
    getData()
  }, [page])

  const renderRow = (item, index) => (
    <StyledTableRow key={index}>
      <TableCell size="small">
        <Typography>{item?.id}</Typography>
      </TableCell>
      <TableCell
        size="small"
        sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
      >
        <Typography>{item?.order_id}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product_quantity}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.order?.delivery_time}</Typography>
      </TableCell>
      <TableCell size="small">
        <Chip
          label={status[item?.order?.status]?.label}
          sx={{
            textTransform: 'capitalize',
            fontWeight: 'medium',
            bgcolor: status[item?.order?.status]?.color,
          }}
        />
      </TableCell>
      <TableCell size="small">
        <Typography>{dayjs(item?.created_at).format('YYYY-MM-DD')}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.order?.total_price}</Typography>
      </TableCell>
      {/* <TableCell size="small">
        <IconButton
          onClick={() => {
            router.push(
              `/admin/orders/view/?id=${item?.id}`
            )
          }}
        >
          <RemoveRedEyeIcon color="primary" />
        </IconButton>
      </TableCell> */}
    </StyledTableRow>
  )

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Backbutton */}
      <BackButton />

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
          View Shipments # {shipmentId}
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          border="1px solid #fb6f92"
          borderColor="divider"
          borderRadius={1}
          p={2}
        >
          <Typography variant="h6" fontWeight="medium">
            Subtotal:
          </Typography>
          <Typography variant="h6" fontWeight="bold" color="primary">
            {data?.total_price_variant ?? '-'}
          </Typography>
        </Stack>
      </Stack>

      {/* Table Container */}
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
            Orders
          </Typography>
          {/* <Typography variant="body1" fontWeight="medium">
                        Filter By:
                    </Typography> */}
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
            isContent={data?.order_items?.length}
          >
            {data?.order_items?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>

      {/* Shipment Info */}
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
          <Typography variant="h6">Shipment Info</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ backgroundColor: 'background.default' }}>
          <Grid container spacing={1}>
            <Grid item xs={12} sm={6}>
              <Typography fontWeight="medium">Brand:</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>{data?.brand}</Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography fontWeight="medium">Arriving Time Date:</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>
                {new Date(data?.arriving_time_date).toLocaleString()}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography fontWeight="medium">Shipment Charges:</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>{data?.shipment_charges}</Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography fontWeight="medium">Number Of Orders:</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>
                {/* {new Date(order.created_at).toLocaleString()} */}
                {data?.order_items?.length}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography fontWeight="medium">Created At:</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography>
                {new Date(data?.created_at).toLocaleString()}
              </Typography>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>
    </Stack>
  )
}

export default ViewShipment
