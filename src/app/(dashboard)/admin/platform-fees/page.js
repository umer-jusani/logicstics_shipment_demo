'use client'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import TableContainer from '@/shared/pure-components/table/TableContainer'
import { Edit } from '@mui/icons-material'
import {
  Button,
  IconButton,
  Stack,
  TableCell,
  TableRow,
  Tooltip,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { useRouter } from 'next/navigation'
import { Fragment, useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useForm } from 'react-hook-form'
const transactionsThLabels = ['Label', 'Fee', 'Type', 'Created At', 'Actions']

function PlatformFees() {
  const { user } = useSelector((state) => state.appReducer)
  const matches = useMediaQuery('(min-width:600px)')
  const [isLoading, setIsLoading] = useState({
    fetchingAdmins: true,
    updatingStatus: false,
  })
  const [admins, setAdmins] = useState({})
  const [search, setSearch] = useState('')
  const [role, setRole] = useState('all')
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState('all')
  const { showToast } = useToast()
  const router = useRouter()
  const [openModal, setOpenModal] = useState(false)
  const [btnLoading, setBtnLoading] = useState(false)
  const [isEdit, setIsEdit] = useState(null)
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm()

  const handleCloseModal = () => {
    setIsEdit(null)
    reset({
      label: '',
      fee: '',
      type: '',
    })
    setOpenModal(false)
  }

  useEffect(() => {
    if (isEdit) {
      reset({
        label: isEdit?.label,
        fee: isEdit?.fee,
        type: isEdit?.type,
      })
      setOpenModal(true)
    }
  }, [isEdit])

  const fetchAdmins = async () => {
    try {
      setIsLoading((prevState) => ({ ...prevState, fetchingAdmins: true }))
      let path = `/platform-fees?page=${page}&per_page=10`
      const { data } = await ApiManager({
        path,
      })
      setAdmins(data?.response)
    } catch (error) {
      console.error('Error fetching admins:', error)
    } finally {
      setIsLoading((prevState) => ({ ...prevState, fetchingAdmins: false }))
    }
  }

  const onSubmit = async (formData) => {
    try {
      setBtnLoading(true)
      const { data } = await ApiManager({
        path: isEdit ? `/platform-fees/${isEdit?.id}` : '/platform-fees',
        method: isEdit ? 'patch' : 'post',
        params: formData,
      })

      showToast(data?.message)
      handleCloseModal()
      fetchAdmins()
    } catch (error) {
      showToast(error?.response?.data?.message || error?.message, 'error')
    } finally {
      setBtnLoading(false)
    }
  }

  const handleStatusChange = async (e, id) => {
    try {
      setIsLoading((prevState) => ({
        ...prevState,
        updatingStatus: [true, id],
      }))
      let { data } = await ApiManager({
        path: `/users/manage-status/${id}`,
        method: 'patch',
        params: {
          status: e ? 'active' : 'inactive',
        },
      })

      showToast(data?.message)

      setAdmins((prevState) => {
        return {
          ...prevState,
          details: prevState?.details?.map((item) => {
            if (item?.id === id) {
              return { ...item, status: e ? 'active' : 'inactive' }
            }
            return item
          }),
        }
      })

      return data
    } catch (error) {
      showToast(error?.response?.data?.message || error?.message, 'error')
    } finally {
      setIsLoading((prevState) => ({ ...prevState, updatingStatus: false }))
    }
  }

  useEffect(() => {
    fetchAdmins()
  }, [search, role, status])

  const RenderRow = ({ item, index, handleStatusChange, isLoading }) => {
    return (
      <TableRow
        key={index}
        sx={{
          '& td': {
            borderColor: 'rgba(232, 232, 232, 1)',
          },
        }}
      >
        <TableCell size="small">
          <Typography sx={{ textTransform: "capitalize" }} >
            {(item?.label?.replace(/_/g, ' ')) || '-'}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography>
            {item?.type === 'percentage' 
              ? `${item?.fee || '-'}%` 
              : `$${item?.fee || '-'}`}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Typography sx={{ textTransform: "capitalize" }}>{item?.type || '-'}</Typography>
        </TableCell>

        <TableCell size="small" sx={{ cursor: 'pointer' }}>
          <Typography>
            {item?.created_at
              ? new Date(item.created_at).toLocaleDateString('en-US', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
              : '--'}
          </Typography>
        </TableCell>
        <TableCell size="small">
          <Stack
            direction={'row'}
            justifyContent={'center'}
            gap={1}
            alignItems={'center'}
          >
            <Tooltip title="Edit" arrow placement="top">
              <IconButton
                onClick={() => {
                  setIsEdit(item)
                }}
              >
                <Edit />
              </IconButton>
            </Tooltip>
          </Stack>
        </TableCell>
      </TableRow>
    )
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      <SectionWrapper>
        {/* Heading */}
        <Stack
          data-role="header"
          direction={'row'}
          width={'100%'}
          justifyContent={'space-between'}
        >
          <Typography variant="h4" fontWeight={'bold'}>
            Platform Fees
          </Typography>
          {/* <Button disabled={admins?.details?.length == 2} variant="contained" onClick={() => setOpenModal(true)}>
            Create
          </Button> */}
        </Stack>

        <Stack data-role="content">
          <TableContainer
            sx={{ whiteSpace: 'noWrap' }}
            thContent={transactionsThLabels.map((value, i) => (
              <TableCell
                key={i}
                sx={{
                  borderColor: 'rgba(232, 232, 232, 1)',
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
            page={admins?.extra?.currentPage}
            totalPages={admins?.extra?.totalPages}
            isLoading={isLoading.fetchingAdmins}
            isContent={admins?.details?.length}
            callBack={(value) => {
              setPage(value)
            }}
          >
            {admins?.details?.map((item, i) => {
              return (
                <Fragment key={i}>
                  <RenderRow
                    item={item}
                    i={i}
                    handleStatusChange={handleStatusChange}
                    isLoading={isLoading.updatingStatus}
                  />
                </Fragment>
              )
            })}
          </TableContainer>
        </Stack>
      </SectionWrapper>

      <ModalWrapper
        open={openModal}
        onClose={handleCloseModal}
        title={isEdit ? 'Edit Platform Fee' : 'Create Platform Fee'}
        size="sm"
        dialogContentSx={{
          minHeight: '200px',
          minWidth: '300px',
        }}
      >
        <Stack
          component="form"
          spacing={2}
          sx={{ p: 2 }}
          onSubmit={handleSubmit(onSubmit)}
        >
          <SelectBox
            label="Label"
            name="label"
            disabled={isEdit}
            control={control}
            placeholder="Select label"
            items={[
              { value: 'tender_poster_fee', label: 'Tender Poster Fee' },
              { value: 'tender_bidder_fee', label: 'Tender Bidder Fee' },
            ]}
            fullWidth
          />
          <InputField
            label="Fee"
            name="fee"
            control={control}
            placeholder="Enter fee amount"
            type="number"
            fullWidth
          />
          <SelectBox
            control={control}
            placeholder="Select type"
            label="Type"
            name="type"
            items={[
              { value: 'fixed', label: 'Fixed' },
              { value: 'percentage', label: 'Percentage' },
            ]}
            fullWidth
          />
          <Stack
            direction="row"
            spacing={2}
            justifyContent="flex-end"
            sx={{ pt: 2 }}
          >
            <Button variant="outlined" type="button" onClick={() => {}}>
              Cancel
            </Button>
            <Button variant="contained" type="submit" loading={btnLoading}>
              Save
            </Button>
          </Stack>
        </Stack>
      </ModalWrapper>
    </Stack>
  )
}

export default PlatformFees
