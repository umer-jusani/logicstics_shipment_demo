'use client'

import { RemoveRedEyeIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { BrandOptions, FLOW_SPACER, status } from '@/shared/constant/constant'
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
  IconButton,
  Stack,
  TableCell,
  Typography,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useToast } from '@/shared/context/ToastContext'

const transactionsThLabels = [
  'Select',
  "Order Id",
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

const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

const CreateShipments = () => {
  const [selOrders, setOrders] = useState([]);
  const [page, setPage] = useState(1)
  const [filters, setFilters] = useState({
    status: "Pending",
    brand: null,
  })
  const [data, setData] = useState({ data: [], total: 0 })
  const [loading, setLoading] = useState(true);
  const [BtnLoading, setBtnLoading] = useState(false);
  const router = useRouter();
  const selectedOrdersTotal = data && data?.data?.filter(order => selOrders.includes(order.id))?.reduce((acc, order) => acc + parseFloat(order.product?.price || 0), 0);
  const allSelected = selOrders.length === data.length;
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()
  const { showToast } = useToast()

  async function getOrderData() {
    try {
      const { data: responsedata } = await ApiManager({
        path: `orders?limit=10&page=${page}`,
        method: 'get',
        params: {
          limit: 10,
          page: page,
          ...filters
        },
      })
      console.log(responsedata, 'responsedata')

      setData(responsedata || [])
    } catch (error) {
      console.log(error, 'errors')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getOrderData()
  }, [page, filters])

  function handleSelectOrder(id) {
    setOrders((prev) => {
      let isHave = prev.includes(id);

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
      setOrders(data.map(item => item.id || []));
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
        <Typography variant="body1">{item.id}</Typography>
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
            fontWeight: "medium",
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

  async function handleCreateShipment(data) {
    setBtnLoading(true)
    try {
      const { data: responsedata } = await ApiManager({
        path: "/shipments",
        method: "post",
        params: { ...data, orders: selOrders },
      })

      showToast('Shipment Created Successfully', 'success')
      router.push('/admin/shipment')
    } catch (error) {
      console.log(errors, 'errors')
      showToast('Failed to Create Shipment',
        'error'
      )
    }
    finally {
      setBtnLoading(false)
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
      <Grid2 container spacing={2} component={'form'}
        onSubmit={handleSubmit(handleCreateShipment)}>
        <Grid2 item size={6}>
          <SelectBox
            control={control}
            name={"brand"}
            label={'Brands'}
            size="small"
            items={BrandOptions}
            minWidth="100%"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            control={control}
            name={"product_quantity"}
            label="Product Quantity"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            control={control}
            name={"price"}
            label="Shipment Cost"
            size="small"
            type="number"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            control={control}
            name={"product_name"}
            label="Product Name"
            size="small"
            sx={{ backgroundColor: 'white' }}
          />
        </Grid2>
        <Grid2 item size={6}>
          <UIDatePicker label={'Arriving Time'} control={control} name='arriving_time_date' />
        </Grid2>
        <Grid2 item size={6}>
          <InputField
            control={control}
            name={"product_description"}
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
              <UIButton type="submit" isLoading={BtnLoading} disabled={!selOrders?.length}>Submit</UIButton>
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
            page={data?.current_page}
            totalPages={data?.last_page}
            callBack={setPage}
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