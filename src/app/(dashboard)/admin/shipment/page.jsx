'use client';
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import InputField from '@/shared/form-control/InputField'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import {
  Chip,
  Stack,
  TableCell,
  Typography
} from '@mui/material'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'

const transactionsThLabels = [
  'Brand',
  'Shipment Price',
  'Product Quantity',
  'Arriving Time',
  'Created At',
  'Action',
]

const TendersPage = () => {
  const router = useRouter();
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)

  async function getShipmentsData() {
    try {
      const { data: responsedata } = await ApiManager({
        path: `shipments`,
        method: 'get',
        params: {
          limit: 10,
          page: page,
        }
      })

      setData(responsedata || {})
    } catch (error) {
      console.log(error, 'errors')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getShipmentsData()
  }, [])


  const renderRow = (item, index) => (
    <StyledTableRow key={index}>
      <TableCell
        size="small"
        sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
      >
        <Typography>{item.brand}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.price}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>{item?.product_quantity}</Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>
          {dayjs(item?.arriving_time_date).format('YYYY-MM-DD')}
        </Typography>
      </TableCell>
      <TableCell size="small">
        <Typography>
          {dayjs(item?.created_at).format('YYYY-MM-DD')}
        </Typography>
      </TableCell>
      <TableCell size="small">
        <UIButton
          variant="outlined"
          callback={() => alert(`Navigate to Tender ${item.id}`)}
        >
          View
        </UIButton>
      </TableCell>
    </StyledTableRow>
  )

  return (
    <Stack spacing={FLOW_SPACER}>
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
          My Shipments
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <InputField
            label="Search here..."
            size="small"
            name="search"
          />
          <UIButton
            callback={() => router.push('/admin/shipment/create')}
            sx={{ px: 4 }}
          >
            Create Shipment
          </UIButton>
        </Stack>
      </Stack>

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
            page={data?.current_page}
            // totalPages={data?.last_page}
            // callBack={setPage}
            isLoading={loading}
            isContent={12}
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

export default TendersPage
