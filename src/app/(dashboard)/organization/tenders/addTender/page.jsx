'use client'
import { DollarIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import MapAutoComplete from '@/shared/components/MapAutoComplete'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import UIFileUploader from '@/shared/components/UIFileUploader/UiFileUploader'
import { FLOW_SPACER } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import UISwitch from '@/shared/form-control/Switch'
import { getPlaceFromLatLng } from '@/shared/hoc/getPlaceFromLatLng'
import ApiManager from '@/shared/hoc/useApiManager'
import SliderWrapper from '@/shared/pure-components/animation-wrapper/SliderWrapper'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import tenderSchema from '@/shared/schemas/tenderSchema'
import { yupResolver } from '@hookform/resolvers/yup'
import { Box, Stack, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { get, set, useForm } from 'react-hook-form'
import { useSelector } from 'react-redux'
import { getGeocode } from 'use-places-autocomplete'

const AddTender = () => {
  const { user } = useSelector((state) => state?.appReducer)
  const forms = [
    { id: 1, label: 'Title', placeholder: 'E.g. Gold Ring', name: 'title' },
    {
      id: 2,
      label: 'Industry',
      name: 'industry_ids',
      type: 'autoComplete',
      placeholder: 'Select Industry',
      url: `/industry?page=1&per_page=250&status=active&exclude_mine=true&user_id=${user?.id}`,
    },
    {
      id: 3,
      label: 'Bid Dealdine',
      name: 'bid_deadline',
      type: 'date_picker',
      placeholder: 'Expiry Date',
    },
    {
      id: 4,
      label: 'Size',
      type: 'autoComplete',
      name: 'size_id',
      url: `/sizes?status=active&page=1&per_page=10`,
      placeholder: 'Select Size',
    },
    // { id: 5, label: "Transporter", name: "transporter", type: "switch" },
    // {
    //   id: 6,
    //   label: "Pickup Address",
    //   name: "pickupAddress",
    //   type: "text_area",
    //   placeholder: "Pickup Address",
    // },
    // {
    //   id: 7,
    //   label: "Drop Off Address",
    //   name: "dropOffAddress",
    //   type: "text_area",
    //   placeholder: "Drop Off Address",
    // },
    {
      id: 5,
      label: 'Tender Budget Amount',
      name: 'tender_budget_amount',
      variant: 'number',
      icon: <DollarIcon />,
    },
    {
      id: 6,
      label: 'Quantity',
      name: 'quantity',
      variant: 'number',
    },
    {
      id: 7,
      label: 'Transportation Required',
      name: 'transporter_id',
      type: 'select_box',
      placeholder: 'Transportation Required',
    },
    {
      id: 8,
      label: 'Transportation Budget Amount',
      name: 'transportation_budget_amount',
      placeholder: 'Transportation Budget Amount',
      variant: 'number',
      icon: <DollarIcon />,
    },
    {
      id: 9,
      label: 'Drop Off Address',
      name: 'drop_off_address',
      type: 'map',
    },
    // { id: 6, label: "Attachments", name: "attachments", type: "fileUploader" },
  ]
  const [selectedDate, setSelectedDate] = useState('')
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const containerRef = useRef(null)
  const [direction, setDirection] = useState('next')
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()
  const [tender, setTender] = useState({})
  const router = useRouter()
  const {
    control,
    formState: { errors },
    reset,
    watch,
    setValue,
    trigger,
    handleSubmit: handleFormSubmit,
  } = useForm({
    resolver: yupResolver(tenderSchema),
    defaultValues: {
      label: 'Home',
      title: '',
      bid_deadline: null,
      industry_ids: {},
      size_id: '',
      tender_budget_amount: '',
      quantity: '',
      drop_off_address: '',
    },
  })
  const answerIndex = [
    'title',
    'industry_ids',
    'bid_deadline',
    'size_id',
    'tender_budget_amount',
    'quantity',
    'drop_off_address',
  ]

  const handleSubmit = async (payload) => {
    payload = {
      ...payload,
      bid_deadline: payload?.bid_deadline,
      tender_budget_amount: payload?.tender_budget_amount,
      quantity: payload?.quantity,
      dropoff_address_id: tender?.dropoff_address_id || '',
      industry_ids: [payload?.industry_ids?.id || ''],
      size_id: payload?.size_id?.id,
      drop_off_address: payload?.drop_off_address || '',
    }
    let addressPayload = await getPlaceFromLatLng(
      payload?.drop_off_address?.latitude,
      payload?.drop_off_address?.longitude
    )
    addressPayload = {
      ...addressPayload,
      latitude: payload?.drop_off_address?.latitude,
      longitude: payload?.drop_off_address?.longitude,
      label: payload?.label,
      city: addressPayload?.address?.split(',')[
        addressPayload?.address?.split(',')?.length - 2
      ],
      state:
        addressPayload?.address?.split(',')[
          addressPayload?.address?.split(',')?.length - 3
        ],
      country:
        addressPayload?.address?.split(',')[
          addressPayload?.address?.split(',')?.length - 1
        ],
    }
    try {
      setLoading(true)
      let { data: data1 } = await ApiManager({
        path: '/address',
        method: 'post',
        params: addressPayload,
      })
      payload = {
        ...payload,
        dropoff_address_id: data1?.response?.details?.id,
      }

      let { label, drop_off_address, transporter_id, ...formData } = payload
      let { data } = await ApiManager({
        path: '/tender',
        method: 'post',
        params: {
          ...formData,
          ...(payload?.transporter_id === 'no'
            ? { transporter_id: user?.id }
            : {}),
        },
      })
      setTender(data?.response?.details)
      showToast('Tender saved successfully')
      router?.push(`/organization/tenders/edit/${data?.response?.details?.id}`)
    } catch (e) {
      console.log(e, 'e')
    } finally {
      setLoading(false)
    }
  }

  const handleNext = async () => {
    // Get the current field name based on the current question
    const currentFieldName = answerIndex[currentQuestion]

    // Manually trigger validation for the current field
    const isValid = await trigger(currentFieldName)

    if (!isValid) {
      // Errors will automatically be shown in your form inputs
      // since react-hook-form is connected to your inputs
      console.log('Validation errors:', errors[currentFieldName])
      return
    }

    // Proceed with navigation if validation passes
    setDirection('next')

    if (currentQuestion === forms.length - 1) {
      // If this is the last question, submit the form
      handleFormSubmit(handleSubmit)()
    } else {
      // Move to next question
      setTimeout(() => {
        const trasporterRequired = watch('transporter_id')
        setCurrentQuestion((prev) =>
          trasporterRequired === 'no' ? prev + 2 : prev + 1
        )
        // Focus on next question if needed
        if (containerRef.current) {
          const nextQuestionElement =
            containerRef.current.children[currentQuestion + 1]
          nextQuestionElement?.scrollIntoView({ behavior: 'smooth' })
        }
      }, 0)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setDirection('back')
      setTimeout(() => {
        setCurrentQuestion((prev) => prev - 1)
        containerRef.current.children[currentQuestion - 1]?.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        })
      }, 0)
    }
  }

  const isMap = forms[currentQuestion]?.type === 'map'

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* <BackButton /> */}
      <SectionWrapper>
        <Stack data-role="header">
          <Typography variant="h5" fontWeight={'bold'}>
            Create New Tender
          </Typography>
        </Stack>
        <Stack
          sx={{
            minHeight: isMap ? '540px!important' : 'auto',
            justifyContent: isMap ? 'center!important' : 'flex-start',
          }}
          data-role="content"
          ref={containerRef}
        >
          {forms.map((question, index) => (
            <Box key={question.id}>
              <SliderWrapper
                direction={direction}
                current={currentQuestion}
                index={index}
                item={question}
                styles={{ width: 'min(700px, 100%)', mx: 'auto' }}
              >
                <Typography variant="h3" fontWeight={'bold'} mb={3}>
                  {question.label}
                </Typography>
                {question.type == 'date_picker' ? (
                  <UIDatePicker
                    control={control}
                    name={question.name}
                    placeholder={question.placeholder}
                    sx={{ width: '100%' }}
                    rules={{ required: 'This field is required' }}
                    error={errors[question.name]}
                  />
                ) : question.type == 'autoComplete' ? (
                  <UiAutoComplete
                    control={control}
                    name={question.name}
                    sx={{ width: '100%' }}
                    url={question?.url || ''}
                    rules={{ required: 'This field is required' }}
                    error={errors[question?.name]}
                    value={watch(question?.name)}
                  />
                ) : question.type == 'switch' ? (
                  <UISwitch
                    control={control}
                    name={question.name}
                    size="medium"
                    rules={{ required: 'This field is required' }}
                    error={errors[question.name]}
                  />
                ) : question.type == 'map' ? (
                  <Stack>
                    <MapAutoComplete
                      name={question.name}
                      radius={watch('radius')}
                      coords={{
                        lat: watch('latitude'),
                        lng: watch('longitude'),
                      }}
                      height="250px"
                      rules={{ required: 'This field is required' }}
                      error={errors[question.name]}
                      handleChange={(e) => {
                        setValue(question.name, e)
                      }}
                    />
                    <Stack
                      direction="row"
                      spacing={2}
                      mt={2}
                      alignItems={'center'}
                    >
                      <Typography>Label:</Typography>
                      <Stack direction="row" spacing={2}>
                        <UIButton
                          variant={
                            watch('label') === 'Home' ? 'outlined' : 'text'
                          }
                          size="small"
                          callback={() => {
                            setValue('label', 'Home')
                          }}
                        >
                          Home
                        </UIButton>
                        <UIButton
                          variant={
                            watch('label') === 'Office' ? 'outlined' : 'text'
                          }
                          size="small"
                          callback={() => {
                            setValue('label', 'Office')
                          }}
                        >
                          Office
                        </UIButton>
                      </Stack>
                    </Stack>
                  </Stack>
                ) : question?.type === 'fileUploader' ? (
                  <UIFileUploader
                    control={control}
                    name={question.name}
                    showDelBtn
                    multiple
                    rules={{ required: 'This field is required' }}
                    error={errors[question.name]}
                  />
                ) : question?.type === 'select_box' ? (
                  <SelectBox
                    name="transporter_id"
                    control={control}
                    sx={{ width: '100%' }}
                    label={question.placeholder}
                    items={[
                      { label: 'Yes', value: 'yes' },
                      { label: 'No', value: 'no' },
                    ]}
                  />
                ) : (
                  <InputField
                    control={control}
                    name={question?.name}
                    type={question.variant}
                    fullWidth={true}
                    placeholder={question.placeholder}
                    icon={question.icon}
                    rules={{ required: 'This field is required' }}
                    error={errors[question.name]}
                    sx={{ width: '100%' }}
                  />
                )}

                <Stack
                  direction={'row'}
                  mt={5}
                  justifyContent={'flex-end'}
                  gap={2}
                >
                  <UIButton
                    variant="outlined"
                    callback={handlePrev}
                    disabled={currentQuestion === 0}
                  >
                    Back
                  </UIButton>
                  <UIButton
                    variant="contained"
                    callback={handleNext}
                    loading={loading}
                    disabled={!watch(question.name)}
                  >
                    {currentQuestion === forms.length - 1 ? 'Create' : 'Next'}
                  </UIButton>
                </Stack>
              </SliderWrapper>
            </Box>
          ))}
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default AddTender
