'use client'
import {
  DollarIcon,
  EditIcon,
  ImageNotFound,
  pdfPreview,
  PlaceHolder,
} from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { UICountdownTimer } from '@/shared/components'
import { GridExample } from '@/shared/components/ag-grid'
import BidModal from '@/shared/components/BidModal'
import MapAutoComplete from '@/shared/components/MapAutoComplete'
import { FLOW_SPACER, status } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import ApiManager from '@/shared/hoc/useApiManager'
import UIButton from '@/shared/pure-components/button/button'
import ConfirmationModal from '@/shared/pure-components/ConfirmationModel/ConfirmationModel'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import { setRatingModal } from '@/store/reducer'
import { useTheme } from '@emotion/react'
import {
  Avatar,
  Box,
  Chip,
  Grid2,
  Modal,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import dayjs from 'dayjs'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { use, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import BasicTabs from './TabPanel'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import ImagePreviewModal from '@/shared/components/ImagePreviewModal'

const DisclaimerBulletPoints = [
  'The information provided in this tender document is for the sole purpose of enabling interested parties to submit a bid',
  'TenderWord does not guarantee the accuracy or completeness of the information and reserves the right to amend, update, or withdraw this document at any time without prior notice.',
]

const TOSBulletPoints = [
  'Bids must comply with the terms and conditions specified in the tender document.',
  'TenderWord shall not be held liable for any costs incurred by bidders during the preparation or submission of their proposals.',
]

const COSBulletPoints = [
  'All items or services offered under this tender are sold on an "as-is" basis. No warranties, either expressed or implied, are provided regarding the quality, condition, or suitability for a specific purpose.',
]

const ConfidentiallyBulletPoints = [
  'All information contained within this tender document must be treated as confidential and should not be disclosed to third parties without written consent.',
]

const LAWBulletPoints = [
  'This tender shall be governed by and interpreted in accordance with (the laws of the state of Delaware).',
]
const transactionsThLabels = ['#ID', 'Title', 'Status', 'Date', 'Responses']
// Sample data for designing the page
const sampleTransactions = [
  {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phoneNumber: '123-456-7890',
    status: 'Paid',
    date: '2025-02-23',
    amount: '80',
  },
  {
    id: 2,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phoneNumber: '987-654-3210',
    status: 'Unpaid',
    date: '2025-02-22',
    amount: '90',
  },
  {
    id: 3,
    firstName: 'Alice',
    lastName: 'Johnson',
    email: 'alice@example.com',
    phoneNumber: '555-666-7777',
    status: 'Paid',
    date: '2025-02-21',
    amount: '80',
  },
  {
    id: 4,
    firstName: 'Michael',
    lastName: 'Brown',
    email: 'michael@example.com',
    phoneNumber: '111-222-3333',
    status: 'Paid',
    date: '2025-02-20',
    amount: '90',
  },
  {
    id: 5,
    firstName: 'Emily',
    lastName: 'Davis',
    email: 'emily@example.com',
    phoneNumber: '444-555-6666',
    status: 'Paid',
    date: '2025-02-19',
    amount: '80',
  },
  {
    id: 6,
    firstName: 'Robert',
    lastName: 'Miller',
    email: 'robert@example.com',
    phoneNumber: '777-888-9999',
    status: 'Unpaid',
    date: '2025-02-18',
    amount: '90',
  },
  {
    id: 7,
    firstName: 'Olivia',
    lastName: 'Wilson',
    email: 'olivia@example.com',
    phoneNumber: '222-333-4444',
    status: 'Paid',
    date: '2025-02-17',
    amount: '80',
  },
  {
    id: 8,
    firstName: 'David',
    lastName: 'Martinez',
    email: 'david@example.com',
    phoneNumber: '666-777-8888',
    status: 'Paid',
    date: '2025-02-16',
    amount: '90',
  },
  {
    id: 9,
    firstName: 'Sophia',
    lastName: 'Anderson',
    email: 'sophia@example.com',
    phoneNumber: '999-000-1111',
    status: 'Unpaid',
    date: '2025-02-15',
    amount: '80',
  },
  {
    id: 10,
    firstName: 'Daniel',
    lastName: 'Thomas',
    email: 'daniel@example.com',
    phoneNumber: '555-444-3333',
    status: 'Paid',
    date: '2025-02-14',
    amount: '90',
  },
]

const TenderView = ({ params }) => {
  // get current login users using redux store
  const { user } = useSelector((state) => state.appReducer)
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const handleOpen = () => setOpen((prev) => !prev)
  const router = useRouter()
  const { showToast } = useToast()
  const dispatch = useDispatch()
  const [modalOpen, setModalOpen] = useState(false)
  const [openRatingModal, setOpenRatingModal] = useState(false)
  const [statusLoading, setStatusLoading] = useState({})
  const [data, setData] = useState([])
  const [bidData, setBidData] = useState([])
  const theme = useTheme()
  const { id } = use(params)
  const [bidStatus, setBidStatus] = useState(null)
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false)
  const [confirmModalText, setConfirmModalText] = useState('')

  const [openImg, setOpenImg] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  const handleImgOpen = (img) => {
    setSelectedImage(img)
    setOpenImg(true)
  }

  const getStatus = async () => {
    try {
      const { data } = await ApiManager({
        path: `/tender/${id}/bid-with-non-created-status`,
        method: 'GET',
      })
      setBidStatus(data?.response?.details)
      // :id/bid-with-non-created-status'
    } catch (error) {
      setBidStatus(null)
      console.log(error, 'error')
    }
  }

  const getTenderDetail = async () => {
    try {
      const { data } = await ApiManager({
        path: `/tender/${id}`,
        method: 'GET',
      })
      setData(data?.response?.details)
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const getBids = async () => {
    try {
      const { data } = await ApiManager({
        path: `/bid?page=1&per_page=10&poster_id=${user?.id}&tender_id=${id}`,
        method: 'GET',
      })
      setBidData(data?.response?.details)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getTenderDetail()
    getStatus()
    getBids()
  }, [])

  const manageStatus = (status) => async () => {
    try {
      setStatusLoading({
        [status]: true,
      })
      const { data: res } = await ApiManager({
        path: `tender/${data?.id}/manage-status`,
        params: {
          tender_status: status,
        },
        method: 'patch',
      })

      showToast(res?.message, 'success')
      dispatch(
        setRatingModal({
          status: true,
          tender_id: data?.id,
          given_to_id:
            user?.id !== data?.created_by?.id
              ? data?.created_by?.id
              : bidStatus?.bidder?.id,
        })
      )
      setIsConfirmModalOpen(false)
      getTenderDetail()
      setOpenRatingModal(true)
    } catch (error) {
      showToast(error.response.data?.details?.tender_status, 'error')
    } finally {
      setStatusLoading({
        [status]: false,
      })
      setLoading(false)
    }
  }

  const handleBidCallback = () => {
    setLoading(true)
    getTenderDetail()
    getStatus()
    setLoading(false)
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Heading */}
      {/* {!loading && user?.id !== data?.created_by?.id && <Typography variant="h4" fontWeight={'bold'}>
        Tenders
      </Typography>} */}
      <BackButton />

      {loading ? (
        <LoadingVariant />
      ) : (
        <SectionWrapper>
          {/* header */}
          <Stack
            data-role="header"
            direction={'row'}
            alignItems={'center'}
            justifyContent="space-between"
            flex={1}
          >
            <Typography
              variant="h4"
              fontWeight={'bold'}
              textTransform={'capitalize'}
            >
              {user?.id !== data?.created_by?.id ? 'Creator' : 'Tender'}
            </Typography>
            <Stack flexDirection={'row'} gap={2}>
              {data?.created_by?.first_name &&
                user?.id !== data?.created_by?.id && (
                  <Tooltip
                    title="View Profile"
                    placement="top-end"
                    followCursor
                    sx={{ cursor: 'pointer' }}
                  >
                    <Stack
                      spacing={0.5}
                      flexDirection={'row'}
                      gap={1}
                      alignItems={'center'}
                      onClick={() => {
                        router.push(
                          `/organization/organization-detail/${data?.created_by?.id}`
                        )
                      }}
                    >
                      <Avatar
                        alt={data?.created_by?.first_name}
                        src={data?.created_by?.profile_image?.url}
                        sx={{
                          width: 35,
                          height: 35,
                        }}
                      />
                      <Stack marginLeft={1} textAlign={'left'}>
                        <Stack direction={'row'} alignItems={'center'} gap={1}>
                          <Typography
                            variant="body2"
                            color="text.primary"
                            fontWeight={'bold'}
                          >
                            {data?.created_by.first_name}{' '}
                            {data?.created_by.last_name}
                          </Typography>
                        </Stack>
                        <Typography variant="caption" color="text.disabled">
                          {data?.created_by.email}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Tooltip>
                )}
              <Stack direction="row" spacing={2}>
                {data?.tender_status == 'draft' &&
                  user?.id == data?.created_by?.id && (
                    <UIButton
                      callback={() =>
                        router.push(`/organization/tenders/edit/${data?.id}`)
                      }
                      variant="outlined"
                      color=""
                      startIcon={<EditIcon />}
                    >
                      Edit
                    </UIButton>
                  )}
              </Stack>
              {data?.bid == null && user?.id !== data?.created_by?.id && (
                <UIButton
                  disabled={
                    new Date(data?.bid_deadline) < new Date() ||
                    data?.is_archived
                  }
                  variant="outlined"
                  color=""
                  callback={
                    user?.connect_account_status == 'connected'
                      ? handleOpen
                      : () => {
                          router.push('/organization/connectStripeAccount')
                        }
                  }
                >
                  Submit a Bid
                </UIButton>
              )}
              {data?.bid !== null && (
                <Stack gap={0.1}>
                  <Typography
                    textTransform={'uppercase'}
                    variant="body2"
                    fontWeight={'bold'}
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    Bid Status
                  </Typography>
                  <Chip
                    sx={{
                      textTransform: 'capitalize',
                      bgcolor: status[data?.bid?.status]?.color,
                    }}
                    label={status[data?.bid?.status]?.label}
                  />
                </Stack>
              )}
              {user?.id === data?.created_by?.id &&
                data?.tender_status == 'delivered' && (
                  <UIButton
                    size="small"
                    variant="contained"
                    callback={() => {
                      setIsConfirmModalOpen(true)
                      setConfirmModalText('Mark Received')
                    }}
                  >
                    Mark Received
                  </UIButton>
                )}

              {user?.id !== data?.created_by?.id &&
                data?.tender_status == 'in_progress' && (
                  <UIButton
                    size="small"
                    variant="contained"
                    sx={{ height: 'fit-content', alignSelf: 'center' }}
                    callback={() => {
                      setIsConfirmModalOpen(true)
                      setConfirmModalText('Mark Delivered')
                    }}
                  >
                    Mark Delivered
                  </UIButton>
                )}

              <BidModal
                open={open}
                item={data}
                callBack={handleBidCallback}
                isUpdate={false}
                onClose={handleOpen}
              />
            </Stack>
          </Stack>

          <Stack data-role="content" spacing={{ xs: 2, md: 6 }}>
            {/* first child */}
            <Stack
              direction={{ xs: 'column-reverse', sm: 'row' }}
              spacing={{ xs: 3, md: 6 }}
            >
              {/* Left Section (7 parts) */}
              <Stack flex={6} spacing={2}>
                <Stack
                  flexDirection={'row'}
                  justifyContent={'space-between'}
                  alignItems={'center'}
                >
                  <Stack
                    width={'100%'}
                    spacing={2}
                    flexDirection={'row'}
                    justifyContent={'space-between'}
                    alignItems={'center'}
                    flexWrap={'wrap'}
                  >
                    <Typography
                      sx={{
                        fontSize: {
                          xs: '30px',
                          md: theme.typography.h2.fontSize,
                        },
                      }}
                      variant="h2"
                      fontWeight={'bold'}
                      textTransform={'capitalize'}
                    >
                      {data?.title}
                    </Typography>
                    <Stack>
                      <Typography variant="subtitle2" color="textDisabled">
                        Bid Deadline{' '}
                        {dayjs(data?.bid_deadline).format('YYYY-MM-DD')}
                      </Typography>
                      <UICountdownTimer deadline={data?.bid_deadline} />
                    </Stack>
                  </Stack>
                </Stack>

                <Stack
                  justifyContent={'center'}
                  bgcolor={'background.lightPurple'}
                  px={2}
                  py={4}
                  borderRadius={'5px'}
                  spacing={2}
                  flex={1}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    width="100%"
                  >
                    <Box component="span" variant="subtitle1" fontWeight="bold">
                      Current Price
                    </Box>
                    <Box
                      component="span"
                      variant="h5"
                      sx={{
                        fontWeight: 'medium',
                        color: 'success.main',
                      }}
                    >
                      US ${data?.tender_budget_amount || 0}
                    </Box>
                  </Stack>

                  <Stack spacing={0.8}>
                    {/* {data?.created_by?.first_name && (
                    <Typography
                      sx={{ display: 'flex', justifyContent: 'space-between' }}
                      color="textDisabled"
                    >
                      Owner
                      <Typography
                        color="textPrimary"
                        fontWeight={'medium'}
                        textTransform={'capitalize'}
                      >
                        {data?.created_by.first_name}{' '}
                        {data?.created_by.last_name}
                      </Typography>
                    </Typography>
                  )} */}

                    {/* {data?.created_by?.email && (
                    <Typography
                      sx={{ display: 'flex', justifyContent: 'space-between' }}
                      color="textDisabled"
                    >
                      Email
                      <Typography color="textPrimary" fontWeight={'medium'}>
                        {data?.created_by.email}
                      </Typography>
                    </Typography>
                  )} */}

                    {data?.tender_status && (
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ color: 'text.disabled' }}
                      >
                        <Box component="span">Tender Status</Box>
                        <Chip
                          sx={{
                            textTransform: 'capitalize',
                            bgcolor: status[data?.tender_status]?.color,
                          }}
                          label={status[data?.tender_status]?.label}
                        />
                      </Stack>
                    )}

                    {data?.quantity && (
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ color: 'text.disabled' }}
                      >
                        <Box component="span">Quantity</Box>
                        <Box
                          component="span"
                          sx={{
                            color: 'text.primary',
                            fontWeight: 'medium',
                            textTransform: 'capitalize',
                          }}
                        >
                          {data?.quantity || 'N/A'}
                        </Box>
                      </Stack>
                    )}

                    {data?.transportation_budget_amount && (
                      <Typography
                        color="textDisabled"
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                        }}
                      >
                        Transportation Budget Amount
                        <Typography color="textPrimary" fontWeight={'medium'}>
                          {data?.transportation_budget_amount}
                        </Typography>
                      </Typography>
                    )}
                  </Stack>
                  <Typography
                    variant="subtitle1"
                    fontWeight={'bold'}
                    sx={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    Industry
                  </Typography>
                  <Stack spacing={0.8}>
                    {data?.industries?.length > 0 &&
                      data?.industries?.map((item) => (
                        <Typography
                          key={item.id}
                          sx={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            bgcolor: 'white',
                            width: 'fit-content',
                            px: 1,
                            py: 0.5,
                            borderRadius: 2,
                          }}
                          color="textDisabled"
                        >
                          {item.name}
                        </Typography>
                      ))}
                  </Stack>
                </Stack>
              </Stack>

              {/* Right Section (5 parts) */}
              <Stack
                onClick={() => {
                  handleImgOpen(data?.tender_image?.url)
                }}
                flex={5}
                bgcolor={'primary.light'}
                sx={{ boxShadow: 3, borderRadius: 2, cursor: 'pointer' }}
                justifyContent={'center'}
              >
                <Image
                  src={data?.tender_image?.url ?? PlaceHolder}
                  layout="responsive"
                  width={100}
                  alt=""
                  height={100}
                />
              </Stack>
            </Stack>

            {data?.pickup_address && (
              <Grid2 size={{ xs: 6 }}>
                <Typography fontWeight="bold">Pick Up Address</Typography>
                <Stack>
                  <MapAutoComplete
                    disabled={true}
                    coords={{
                      lat: data?.pickup_address?.coordinates?.coordinates[1],
                      lng: data?.pickup_address?.coordinates?.coordinates[0],
                    }}
                    height="250px"
                  />
                </Stack>
              </Grid2>
            )}

            {data?.dropoff_address && (
              <Grid2 size={{ xs: 6 }}>
                <Typography fontWeight="bold">Drop Off Address</Typography>
                <Stack>
                  <MapAutoComplete
                    disabled={true}
                    coords={{
                      lat: data?.dropoff_address?.coordinates?.coordinates[1],
                      lng: data?.dropoff_address?.coordinates?.coordinates[0],
                    }}
                    height="250px"
                  />
                </Stack>
              </Grid2>
            )}

            {/* user?.id == data?.created_by?.id */}
            <BasicTabs
              shouldShowBidHistory={
                user?.id == data?.created_by?.id ||
                user?.role == 'admin' ||
                user?.role == 'super_admin'
              }
            >
              <Stack spacing={6}>
                <Stack spacing={3}>
                  {data?.medias?.length > 0 && (
                    <Grid2 size={{ xs: 6 }}>
                      <Typography variant="h5" fontWeight="bold" pb={2}>
                        Library
                      </Typography>
                      <Stack flexDirection={'row'} gap={2} flexWrap={'wrap'}>
                        {data?.medias.map((item, index) => (
                          <Image
                            src={pdfPreview}
                            key={index}
                            alt={`Preview ${index}`}
                            width={100}
                            height={100}
                            style={{
                              width: '100px',
                              height: '100px',
                              objectFit: 'cover',
                              borderRadius: '8px',
                              cursor: 'pointer',
                              border: '1px solid #ccc',
                              padding: '8px',
                            }}
                            priority
                            onClick={() => window.open(item.url)}
                          />
                        ))}
                      </Stack>
                    </Grid2>
                  )}
                  <TenderInfoSection
                    title={'Disclaimer'}
                    bulletPoints={DisclaimerBulletPoints}
                  />
                  <TenderInfoSection
                    title={'Terms of Submission'}
                    bulletPoints={TOSBulletPoints}
                  />
                  <TenderInfoSection
                    title={'Conditions of Sale'}
                    bulletPoints={COSBulletPoints}
                  />
                  <TenderInfoSection
                    title={'Confidentiality'}
                    bulletPoints={ConfidentiallyBulletPoints}
                  />
                  <TenderInfoSection
                    title={'Governing Law'}
                    bulletPoints={LAWBulletPoints}
                  />
                </Stack>
              </Stack>
              {/* <>
              <TableContainer
                sx={{ whiteSpace: 'noWrap' }}
                thContent={transactionsThLabels.map((value, i) => (
                  <TableCell key={i}>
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
                totalPages={2}
                // callBack={setPage}
                isLoading={false}
                isContent={transactions?.length}
              >
                {transactions?.map((item, i) => {
                  return <Fragment key={i}>{renderRow(item, i)}</Fragment>
                })}
              </TableContainer>
            </> */}
              <>
                <GridExample
                  getTenderDetail={getTenderDetail}
                  getStatus={getStatus}
                  bidStatus={bidStatus}
                  callBack={() => {
                    getBids()
                    getTenderDetail()
                    getStatus()
                  }}
                  data={bidData}
                  loading={loading}
                />
              </>
            </BasicTabs>
          </Stack>
        </SectionWrapper>
      )}

      {/* ModalWrapper */}
      <ModalWrapper open={modalOpen} onClose={() => setModalOpen(false)}>
        <Stack mx={'auto'} spacing={3}>
          <Stack spacing={-0.2}>
            <Typography variant="h6" fontWeight={'bold'}>
              Submit A Bi
            </Typography>
            <Typography variant="body2">
              Submit your bid to proceed with the evaluation process.
            </Typography>
          </Stack>
          {/* Forms */}
          <Stack spacing={1.5}>
            <SelectBox
              name="Account Type"
              labelTop="Account Type"
              // label="Account Type"
              items={[
                { label: 'All', value: 'all' },
                { label: 'Outsource', value: 'outSource' },
                { label: 'In-House', value: 'inHouse' },
              ]}
              minWidth="400px"
            />
            <InputField
              labelTop="Bid Amount"
              type="number"
              icon={<DollarIcon />}
            />
          </Stack>
          {/* Button */}
          <UIButton>Submit</UIButton>
        </Stack>
      </ModalWrapper>

      {/* Mark Received/Deliver Modal */}
      <ConfirmationModal
        open={isConfirmModalOpen}
        matchText={confirmModalText}
        close={() => {
          setIsConfirmModalOpen(false)
          setConfirmModalText('')
        }}
        callBack={manageStatus(
          confirmModalText == 'Mark Received' ? 'received' : 'delivered'
        )}
      />
      {openImg && (
        <ImagePreviewModal
          open={openImg}
          image={selectedImage}
          setOpenImg={setOpenImg}
          setSelectedImage={setSelectedImage}
        />
      )}
    </Stack>
  )
}

export default TenderView

const TenderInfoSection = ({ title, bulletPoints = [] }) => {
  return (
    <Stack spacing={1.5}>
      <Typography variant="h5" fontWeight={'bold'}>
        {title}
      </Typography>
      <Stack>
        {bulletPoints?.map((ele, i) => (
          <Typography key={i}>&bull; {ele}</Typography>
        ))}
      </Stack>
    </Stack>
  )
}

const LoadingVariant = () => (
  <SectionWrapper>
    {/* Header Skeleton */}
    <Stack
      data-role="header"
      direction={'row'}
      alignItems={'center'}
      justifyContent="space-between"
      flex={1}
    >
      <Skeleton variant="rounded" width={120} height={40} />
      <Stack direction="row" spacing={2}>
        <Skeleton variant="rounded" width={100} height={36} />
        <Skeleton variant="rounded" width={100} height={36} />
      </Stack>
    </Stack>

    {/* Content Skeleton */}
    <Stack data-role="content" spacing={{ xs: 2, md: 6 }}>
      {/* First Row */}
      <Stack
        direction={{ xs: 'column-reverse', sm: 'row' }}
        spacing={{ xs: 3, md: 6 }}
      >
        {/* Left Section */}
        <Stack flex={6} spacing={2}>
          <Stack
            flexDirection={'row'}
            justifyContent={'space-between'}
            alignItems={'center'}
          >
            <Skeleton variant="rounded" width="30%" height={50} />
            <Stack alignItems="flex-end">
              <Skeleton variant="text" width={120} />
              <Skeleton variant="text" width={120} />
            </Stack>
          </Stack>

          <Stack
            justifyContent={'center'}
            // bgcolor={'background.lightPurple'}
            px={2}
            py={4}
            borderRadius={'5px'}
            spacing={2}
            flex={1}
          >
            {/* <Skeleton variant="text" width="60%" height={30} /> */}
            {[...Array(2)].map((_, i) => (
              <Stack key={i} direction="row" justifyContent="space-between">
                <Skeleton variant="text" width="40%" />
                <Skeleton variant="text" width="30%" />
              </Stack>
            ))}

            <Skeleton variant="text" width="10%" height={30} />
            <Skeleton variant="text" width="30%" height={30} />
          </Stack>
        </Stack>

        {/* Right Section */}
        <Stack flex={5}>
          <Skeleton
            variant="rounded"
            width="100%"
            height={300}
            sx={{ borderRadius: 2 }}
          />
        </Stack>
      </Stack>

      <Skeleton variant="text" width="20%" height={30} />
      <Stack gap={1}>
        <Skeleton variant="text" width="10%" height={30} />
        <Skeleton variant="text" width="100%" height={140} />
      </Stack>
    </Stack>
  </SectionWrapper>
)
