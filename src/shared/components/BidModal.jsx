import React, { useEffect, useState } from 'react'
import ModalWrapper from '../pure-components/ModalWrapper/ModalWrapper'
import {
  Checkbox,
  FormControlLabel,
  FormGroup,
  Stack,
  Typography,
} from '@mui/material'
import UIDatePicker from '../form-control/DatePicker'
import InputField from '../form-control/InputField'
import { Controller, useForm } from 'react-hook-form'
import UIButton from '../pure-components/button/button'
import ApiManager from '../hoc/useApiManager'
import { useToast } from '../context/ToastContext'
import { errorSetter } from '../helper/errorSetter'
import dayjs from 'dayjs'

import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { CheckBox } from '@mui/icons-material'
import UICheckbox from '../form-control/Checkbox'

export const bidSchema = yup.object().shape({
  delivery_date: yup
    .date()
    .min(dayjs().startOf('day'), 'Delivery date must be today or in the future')
    .required('Delivery date is required'),
  amount: yup
    .number()
    .typeError('Amount must be a valid number')
    .positive('Amount must be a positive value')
    .required('Amount is required'),
})

const BidModal = ({
  open,
  item,
  isUpdate,
  callBack = () => {},
  onClose = () => {},
}) => {
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()

  const {
    control,
    setError,
    setValue,
    formState: { errors },
    handleSubmit,
  } = useForm({
    resolver: yupResolver(bidSchema),
  })

  useEffect(() => {
    if (isUpdate) {
      Object.entries(item)?.map(([key, value]) => {
        if (key === 'delivery_date') {
          setValue(key, dayjs(value))
        } else {
          console.log('key', key, value)

          setValue(key, value)
        }
      })
    }
  }, [item])

  const handleSubmitBid = async (payload) => {
    setLoading(true)
    try {
      const { data } = await ApiManager({
        method: isUpdate ? 'patch' : 'post',
        path: isUpdate ? `/bid/${item?.id}` : `/bid`,
        params: {
          transport_provide: !!payload?.transport_provide,
          amount: payload?.amount,
          delivery_date: payload?.delivery_date,
          ...(!isUpdate && { tender_id: item?.id }),
        },
      })
      showToast(data?.message)
      // if(isUpdate)
      callBack()
      onClose()
    } catch (error) {
      if (error?.response?.data?.statusCode === 422) {
        errorSetter(error, setError)
      } else {
        showToast(error?.response?.data?.message, 'error')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <ModalWrapper open={open} onClose={onClose}>
      <Stack
        mx={5}
        gap={3}
        component="form"
        onSubmit={handleSubmit(handleSubmitBid)}
      >
        <Stack>
          <Typography variant="h5" fontWeight="SemiBold">
            {isUpdate ? 'Update Bid' : ' Submit A Bid'}
          </Typography>
          <Typography>
            Submit your bid to proceed with the evaluation process.
          </Typography>
        </Stack>
        <UIDatePicker
          name="delivery_date"
          labelTop={'Estimated Delivery Time'}
          control={control}
        />
        <InputField
          placeholder="Enter Amount"
          name="amount"
          type="number"
          labelTop={'Bid Amount'}
          control={control}
        />
        {!item?.transporter?.id && (
          <UICheckbox
            name="transport_provide"
            control={control}
            label={
              <Typography sx={{ userSelect: 'none' }} fontWeight={'medium'}>
                I will provide transportation
              </Typography>
            }
          />
        )}
        <UIButton type="submit" isLoading={loading}>
          {isUpdate ? 'Update Bid' : 'Submit'}
        </UIButton>
      </Stack>
    </ModalWrapper>
  )
}

export default BidModal
