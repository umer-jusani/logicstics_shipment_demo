'use client'
import { AddIcon, SearchIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { UICountdownTimer } from '@/shared/components'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import { FLOW_SPACER, status, TENDER_STATUS } from '@/shared/constant/constant'
import UICheckbox from '@/shared/form-control/Checkbox'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import UIButton from '@/shared/pure-components/button/button'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { StyledTableRow } from '@/shared/pure-components/table/ui'
import useTender from '@/shared/services/getTender'
import { ClearSharp } from '@mui/icons-material'
import {
  Chip,
  IconButton,
  Stack,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material'
import { debounce } from 'lodash'
import { useRouter } from 'next/navigation'
import { Fragment, useCallback, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'

const transactionsThLabels = [
  'Title',
  'Budget Amount',
  'Quantity',
  'Status',
  'Type',
  'Organization',
  'Industry',
  'Location',
  'Size',
  'Bid Deadline',
  'Size',
  'Action',
]
const Tenders = () => {
  const router = useRouter()
  const { control, watch, setValue } = useForm({
    defaultValues: {
      search: '',
    },
  })
  let filter = watch()

  const [debouncedSearch, setDebouncedSearch] = useState(filter?.search || '')

  const updateDebouncedSearch = useCallback(
    debounce((searchValue) => {
      setDebouncedSearch(searchValue)
    }, 500),
    []
  )

  useEffect(() => {
    updateDebouncedSearch(filter?.search)
  }, [filter?.search, updateDebouncedSearch])

  const {
    tenders: transactions,
    loading,
    loadMore,
    totalPage,
    page,
  } = useTender({
    append: false,
    params: {
      exclude_expired: filter?.exclude_expired,
      industry_id: filter?.industry?.id,
      size_id: filter?.size?.id,
      company_type_id: filter?.type?.id,
      location: filter?.location?.name,
      search: debouncedSearch,
      created_by_id: filter?.created_by_id?.id,
      tender_status: filter?.tender_status?.id,
    },
  })

  const renderRow = (item, index) => {
    return (
      <StyledTableRow key={index}>
        <TableCell
          sx={{ position: 'sticky', left: 0, bgcolor: 'white' }}
          size="small"
        >
          {item?.title}
        </TableCell>
        <TableCell size="small">
          <Typography>{'$' + item?.tender_budget_amount}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.quantity ?? '1'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Chip
            label={status[item.tender_status].label}
            sx={{
              textTransform: 'capitalize',
              bgcolor: status[item.tender_status].color,
            }}
          />
        </TableCell>
        <TableCell size="small">
          <Typography>{`${item?.created_by?.company_type?.name || "-"}`}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{`${item?.created_by?.first_name} ${item?.created_by?.last_name}`}</Typography>
        </TableCell>
        <TableCell size="small">
          {item?.industries?.map((each, i) => {
            return (
              <Tooltip title={each?.name} >
                <Typography noWrap sx={{ maxWidth: 150 }}>{each?.name || '-'}</Typography>
              </Tooltip>
            )
          })}
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.dropoff_address?.country || '-'}</Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.size?.range}</Typography>
        </TableCell>
        <TableCell size="small">
          <UICountdownTimer deadline={item?.bid_deadline} />
        </TableCell>
        <TableCell size="small">
          <Typography>{item?.size?.range}</Typography>
        </TableCell>
        <TableCell size="small">
          <UIButton
            variant="outlined"
            color=""
            callback={() => router.push(`/admin/tenders/${item?.id}`)}
          >
            View
          </UIButton>
        </TableCell>
      </StyledTableRow>
    )
  }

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
          Tenders
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1}>
          <InputField
            label="Search here..."
            size="small"
            icon={
              debouncedSearch ? (
                <IconButton onClick={() => setValue('search', '')}>
                  <ClearSharp />
                </IconButton>
              ) : (
                <SearchIcon />
              )
            }
            control={control}
            name="search"
          />
        </Stack>
      </Stack>

      <SectionWrapper>
        <Stack
          data-role="header"
          width={'100%'}
          direction={'row'}
          gap={2}
          py={2}
          flexWrap="wrap"
        >
          <UiAutoComplete
            control={control}
            size="small"
            label="Industry"
            url={`/industry?page=1&per_page=250&status=active&exclude_mine=true`}
            name="industry"
          />
          <UiAutoComplete
            control={control}
            size="small"
            label="Organizations"
            url={'/users?page=1&per_page=10&role=organization&status=active'}
            name="created_by_id"
          />
          <UiAutoComplete
            control={control}
            size="small"
            name="size"
            label="Size"
            url={`/sizes?status=active&page=1&per_page=10`}
          />
          <UiAutoComplete
            control={control}
            name="type"
            size="small"
            label="Type"
            url={'company-type?status=active&page=1&per_page=10'}
          />
          <UiAutoComplete
            control={control}
            name="location"
            size="small"
            label="Location"
            url={'country?page=1&per_page=100&status=active'}
          />
          <UiAutoComplete
            control={control}
            name="tender_status"
            size="small"
            label="Status"
            opt={TENDER_STATUS}
          />
          <UICheckbox
            fullWidth
            size="small"
            name="exclude_expired"
            label="Exclude Expired"
            control={control}
          />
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
            page={page}
            totalPages={totalPage}
            callBack={(e) => loadMore(e)}
            isLoading={loading}
            isContent={transactions?.length}
          >
            {transactions?.map((item, i) => {
              return <Fragment key={i + 1}>{renderRow(item, i)}</Fragment>
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default Tenders
