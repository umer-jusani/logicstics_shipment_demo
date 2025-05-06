'use client'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import AddTenderSkeleton from '@/shared/components/AddTenderPageSkeleton'
import AvatarWithImageUpload from '@/shared/components/AvatarWithImageUpload'
import BannerPicker from '@/shared/components/BannerPicker/BannerPicker'
import ImagePreviewModal from '@/shared/components/ImagePreviewModal'
import MapAutoComplete from '@/shared/components/MapAutoComplete'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import UIFileUploader from '@/shared/components/UIFileUploader/UiFileUploader'
import { FLOW_SPACER } from '@/shared/constant/constant'
import { useDialog } from '@/shared/context/DialogContext'
import { useToast } from '@/shared/context/ToastContext'
import UIDatePicker from '@/shared/form-control/DatePicker'
import EditableField from '@/shared/form-control/EditableField'
import { getPlaceFromLatLng } from '@/shared/hoc/getPlaceFromLatLng'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import { RemoveRedEye } from '@mui/icons-material'
import { Box, Chip, Grid2, Stack, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { easeInOut } from 'framer-motion'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState, useCallback, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'

export default function Page() {
  // Memoize initial state to prevent unnecessary re-renders
  const initialLoadingState = useMemo(
    () => ({
      gettingData: true,
      saving: false,
      publishing: false,
      deletingAttachment: false,
      uploadingAttachment: false,
    }),
    []
  )

  const [tender, setTender] = useState(null)
  const [tenderImage, setTenderImage] = useState(null)
  const [edit, setEdit] = useState(true)
  const [disabled, setDisabled] = useState(false)
  const [loading, setLoading] = useState(initialLoadingState)
  const [attachment, setAttachment] = useState(0)
  const [initialImages, setInitialImages] = useState([])
  const [initialImage, setInitialImage] = useState([])
  const [openImg, setOpenImg] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  const handleImgOpen = (img) => {
    let image

    // If it's a File or Blob, create a URL
    if (img instanceof File || img instanceof Blob) {
      image = URL.createObjectURL(img)
    } else {
      image = img
    }

    setSelectedImage(image)
    setOpenImg(true)
  }
  const { showToast } = useToast()
  const { showDialog } = useDialog()
  const { id } = useParams()
  const router = useRouter()
  const { user } = useSelector((state) => state.appReducer)

  const {
    control,
    handleSubmit: handleFormSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm()

  // Memoize handlers to prevent unnecessary re-renders
  const handleImageUploader = useCallback(
    async (e) => {
      if (e?.length < tender?.medias?.length) {
        try {
          setLoading((prev) => ({ ...prev, deletingAttachment: true }))
          const { data } = await ApiManager({
            path: `/media/${e[e.length - 1]?.id}`,
            params: { id: e[e.length - 1]?.id },
            method: 'delete',
          })
          showToast(data?.message, 'success')
          setAttachment((prev) => prev - 1)
        } catch (error) {
          console.error('Image deletion error:', error)
        } finally {
          setLoading((prev) => ({ ...prev, deletingAttachment: false }))
        }
      } else {
        try {
          setLoading((prev) => ({ ...prev, uploadingAttachment: true }))
          const { data } = await ApiManager({
            path: `/tender/${tender?.id}/attachment`,
            method: 'post',
            params: { file: e[e?.length - 1] },
            header: { 'Content-Type': 'multipart/form-data' },
          })
          showToast(data?.message, 'success')
        } finally {
          setLoading((prev) => ({ ...prev, uploadingAttachment: false }))
        }
      }
    },
    [tender?.id, tender?.medias?.length, showToast]
  )

  const handleSubmit = useCallback(
    async (formData) => {
      try {
        setLoading((prev) => ({ ...prev, saving: true }))

        const processedFormData = {
          ...formData,
          bid_deadline: formData?.bid_deadline,
          tender_budget_amount: formData?.tender_budget_amount,
          quantity: formData?.quantity,
          dropoff_address_id: tender?.dropoff_address_id || '',
          industry_ids: [formData?.industries?.id || ''],
          size_id: formData?.size?.id,
          drop_off_address: formData?.drop_off_address || '',
          tender_image:
            formData?.tender_image instanceof File
              ? formData?.tender_image
              : null,
        }

        let addressPayload = await getPlaceFromLatLng(
          formData?.drop_off_address?.latitude,
          formData?.drop_off_address?.longitude
        )

        // Process address data
        const { data: addressData } = await ApiManager({
          path: '/address',
          method: 'post',
          params: {
            ...addressPayload,
            country:
              addressPayload?.address?.split(',')?.[
                addressPayload?.address?.split(',')?.length - 1
              ],
            state:
              addressPayload?.address?.split(',')?.[
                addressPayload?.address?.split(',')?.length - 2
              ],
            latitude: formData?.drop_off_address?.latitude,
            longitude: formData?.drop_off_address?.longitude,
            label: formData?.label,
          },
        })

        const {
          label,
          drop_off_address,
          transporter_id,
          industries,
          size,
          ...payload
        } = {
          ...processedFormData,
          dropoff_address_id: addressData?.response?.details?.id,
        }

        const { data } = await ApiManager({
          path: `/tender/${id}`,
          method: 'patch',
          params: {
            ...payload,
            ...(payload?.transporter_id === 'yes'
              ? {
                  transport_id: payload?.transporter_id,
                }
              : {}),
          },
          header: { 'Content-Type': 'multipart/form-data' },
        })

        setTender(data?.response?.details)
        showToast('Tender saved successfully')
        router?.push(
          `/organization/tenders/edit/${data?.response?.details?.id}`
        )
        return data
      } catch (error) {
        console.error('Submit error:', error)
        showToast(
          error?.response?.data?.details?.message ||
            error?.message ||
            'Something went wrong',
          'error'
        )
      } finally {
        setLoading((prev) => ({ ...prev, saving: false }))
      }
    },
    [id, router, showToast, tender?.dropoff_address_id]
  )

  const handlePublish = useCallback(
    async (formData) => {
      try {
        setLoading((prev) => ({ ...prev, publishing: true }))
        const response = await handleSubmit(formData)

        // Only proceed with status update if submit was successful
        if (response?.status === 200) {
          const { data } = await ApiManager({
            path: `/tender/${id}/manage-status`,
            method: 'patch',
            params: { tender_status: 'pending_approval' },
          })
          showToast('Tender published successfully')
          setDisabled(true)
        }
      } catch (error) {
        console.error('Publish error:', error)
        showToast('Failed to publish tender', 'error')
      } finally {
        setLoading((prev) => ({ ...prev, publishing: false }))
      }
    },
    [id, showToast, handleSubmit]
  )

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await ApiManager({ path: `/tender/${id}` })
        const details = data?.response?.details

        setTender(details)
        setAttachment(details?.medias?.length)
        setDisabled(details?.tender_status === 'pending_approval')
        setInitialImage(details?.medias || [])
        setTenderImage(details?.tender_image)
        reset({
          title: details?.title,
          industries: details?.industries[0],
          bid_deadline: dayjs(details?.bid_deadline),
          size: details?.size,
          tender_budget_amount: details?.tender_budget_amount,
          transportation_budget_amount: details?.transportation_budget_amount,
          quantity: details?.quantity,
          label: details?.dropoff_address?.label,
          transporter_id: details?.transporter?.id ? 'no' : 'yes',
          drop_off_address: {
            latitude: details?.dropoff_address?.coordinates?.coordinates[1],
            longitude: details?.dropoff_address?.coordinates?.coordinates[0],
          },
          dropoff_address_id: details?.dropoff_address?.id,
        })
      } catch (error) {
        console.error('Data fetch error:', error)
      } finally {
        setLoading((prev) => ({ ...prev, gettingData: false }))
      }
    }

    fetchData()
  }, [id, reset])

  const tender_image = watch('tender_image')

  if (loading?.gettingData) return <AddTenderSkeleton />
  console.log(watch('drop_off_address'), 'dropoff')
  // Rest of the JSX remains the same...
  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />

      <SectionWrapper>
        <Stack data-role="header">
          <Typography variant="h5" fontWeight={'bold'}>
            Update Tender
          </Typography>
        </Stack>

        <Stack data-role="content" spacing={{ md: 4, xs: 3 }}>
          <Grid2 container spacing={2}>
            <Grid2 size={{ xs: 12 }}>
              <Typography fontWeight="bold">Tender Image</Typography>
              {/* <UIFileUploader
                showDelBtn
                initialImages={tender?.tender_image || []}
                disabled={!edit || loading?.saving || disabled}
                accept={'image/jpg, image/jpeg, image/png'}
                onChange={(e) => {
                  setValue('tender_image', e?.length ? e[0] : null)
                }}
              /> */}

              <Box sx={{ position: 'relative', width: '100%' }}>
                <BannerPicker
                  onImageSelect={(img) => {
                    setTenderImage(null)
                    setValue('tender_image', img[0]?.file)
                  }}
                  value={tender?.tender_image?.url}
                  previewImage={tenderImage?.url}
                  disable={disabled}
                />
                {tender_image && (
                  <RemoveRedEye
                    onClick={() => handleImgOpen(tender_image)}
                    sx={{
                      position: 'absolute',
                      bottom: 8,
                      right: 8,
                      color: 'rgba(0,0,0,0.6)',
                      cursor: 'pointer',
                      zIndex: '999',
                    }}
                  />
                )}
              </Box>
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography fontWeight="bold">Title</Typography>
              <EditableField
                edit={edit}
                value={tender?.title || '--'}
                name="title"
                size="small"
                disabled={disabled}
                control={control}
              />
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography fontWeight="bold">Industry</Typography>
              <EditableField
                type="autocomplete"
                url={'/industry'}
                edit={edit}
                value={tender?.industries[0] || '--'}
                name="industries"
                size="small"
                disabled={disabled}
                control={control}
              />
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography fontWeight="bold">Bid Deadline</Typography>
              <UIDatePicker
                sx={{ width: '100%' }}
                control={control}
                size="small"
                name="bid_deadline"
                disabled={disabled}
              />
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography fontWeight="bold">Sizes</Typography>
              <EditableField
                type="autocomplete"
                edit={edit}
                control={control}
                size="small"
                name="size"
                disabled={disabled}
                value={
                  { id: tender?.size?.id, name: tender?.size?.range } || '--'
                }
                url={`/sizes?status=active&page=1&per_page=10`}
              />
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography fontWeight="bold">Tender Budget Amount</Typography>
              <EditableField
                edit={edit}
                disabled={disabled}
                control={control}
                size="small"
                name="tender_budget_amount"
              />
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography fontWeight="bold">Quantity</Typography>
              <EditableField
                edit={edit}
                control={control}
                disabled={disabled}
                size="small"
                name="quantity"
              />
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
              <Typography fontWeight="bold">Transportation Required</Typography>
              <EditableField
                edit={edit}
                control={control}
                disabled={disabled}
                name="transporter_id"
                type="select_box"
                items={[
                  {
                    label: 'Yes',
                    value: 'yes',
                  },
                  {
                    label: 'No',
                    value: 'no',
                  },
                ]}
                size="small"
              />
            </Grid2>
            {watch('transporter_id') === 'yes' && (
              <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
                <Typography fontWeight="bold">
                  Transportation Budget Amount
                </Typography>
                <EditableField
                  edit={edit}
                  disabled={disabled}
                  control={control}
                  size="small"
                  name="transportation_budget_amount"
                />
              </Grid2>
            )}
            <Grid2 size={{ xs: 12 }}>
              <Typography fontWeight="bold">Drop Off Address</Typography>
              <Stack>
                <MapAutoComplete
                  // coords={{
                  //   lat: tender?.dropoff_address?.coordinates?.coordinates[1],
                  //   lng: tender?.dropoff_address?.coordinates?.coordinates[0],
                  // }}
                  height="250px"
                  // error={formErrors?.place_id}
                  //    disabled={disabled}
                  handleChange={(e) => {
                    reset({
                      ...watch(),
                      drop_off_address: {
                        ...e,
                      },
                    })
                  }}
                  disabled={disabled}
                />
                <Stack direction="row" spacing={2} mt={2}>
                  <Typography>Label:</Typography>
                  <Stack direction="row" spacing={2}>
                    <UIButton
                      variant={watch('label') === 'Home' ? 'outlined' : 'text'}
                      size="small"
                      disabled={disabled}
                    >
                      Home
                    </UIButton>
                    <UIButton
                      size="small"
                      variant={
                        watch('label') === 'Office' ? 'outlined' : 'text'
                      }
                      disabled={disabled}
                    >
                      Office
                    </UIButton>
                  </Stack>
                </Stack>
              </Stack>
            </Grid2>
            <Grid2 size={{ xs: 12 }}>
              <Typography fontWeight="bold">Attachments</Typography>
              <UIFileUploader
                showDelBtn
                multiple
                initialImages={initialImage || []}
                disabled={
                  !edit ||
                  loading?.deletingAttachment ||
                  loading?.uploadingAttachment ||
                  disabled
                }
                loading={
                  loading?.deletingAttachment || loading?.uploadingAttachment
                }
                onChange={(e) => {
                  handleImageUploader(e)
                }}
              />
            </Grid2>
            <Grid2 size={{ xs: 12, sm: 6 }}></Grid2>
            <Grid2 size={{ xs: 12, sm: 6 }}>
              <Stack direction={'row'} justifyContent={'flex-end'} gap={2}>
                <UIButton
                  variant="contained"
                  callback={handleFormSubmit(handleSubmit)}
                  disabled={
                    loading?.saving ||
                    loading?.deletingAttachment ||
                    loading?.uploadingAttachment ||
                    disabled ||
                    loading?.publishing
                  }
                  loading={loading?.saving}
                >
                  Save as Draft
                </UIButton>
                <UIButton
                  disabled={
                    loading?.saving ||
                    loading?.deletingAttachment ||
                    loading?.uploadingAttachment ||
                    disabled ||
                    loading?.publishing
                  }
                  loading={loading?.publishing}
                  variant="outlined"
                  callback={() => {
                    if (user?.payment_method_status === 'not_provided') {
                      router.push('/organization/manage-bank-account')
                    } else {
                      showDialog({
                        type: 'confirm',
                        title: 'Important Notice',
                        message:
                          'Once you publish this tender, you will not be able to edit it further. Are you sure you want to proceed with publishing?',
                        onConfirm: handleFormSubmit(handlePublish),

                        onCancel: () => {
                          console.log('Publishing canceled')
                        },
                      })
                    }
                  }}
                >
                  Publish
                </UIButton>
              </Stack>
            </Grid2>
          </Grid2>
        </Stack>
      </SectionWrapper>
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
