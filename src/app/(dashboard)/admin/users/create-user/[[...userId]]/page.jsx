'use client'
import React, { useEffect, useState } from 'react'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import {
  createUserSelectOptions,
  FLOW_SPACER,
  selectOptions,
} from '@/shared/constant/constant'
import {
  Chip,
  CircularProgress,
  Grid2,
  IconButton,
  MenuItem,
  Select,
  Skeleton,
  Stack,
  TextField,
} from '@mui/material'
import ApiManager from '@/shared/hoc/useApiManager'
import { useParams, useRouter } from 'next/navigation'
import EditableField from '@/shared/form-control/EditableField'
import UiButton from '@/shared/components/UiButton'
import { Clear, Edit } from '@mui/icons-material'
import { Controller, useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { userSchema, userSchemaForUpdate } from '@/shared/schemas/userSchema'
import { useToast } from '@/shared/context/ToastContext'
import { useSelector } from 'react-redux'
import InputField from '@/shared/form-control/InputField'
export default function page() {
  const [isLoading, setLoading] = useState({
    gettingUser: false,
    updatingUser: false,
  })
  const { userId } = useParams()
  const [isUpdate, setIsUpdate] = useState(!userId)
  const [user, setUser] = useState(null)
  const { showToast } = useToast()
  const router = useRouter()
  const {
    control,
    handleSubmit,
    formState: { errors },
    setError,
    reset,
    watch,
    setValue,
  } = useForm({
    resolver: yupResolver(userId ? userSchemaForUpdate : userSchema),
  })
  console.log(errors)
  const fetchUser = async () => {
    try {
      setLoading((prev) => ({ ...prev, gettingUser: true }))
      const { data } = await ApiManager({
        path: `/users/${userId[0]}`,
      })
      setUser(data?.response?.details)
      reset({
        first_name: data?.response?.details?.first_name,
        last_name: data?.response?.details?.last_name,
        email: data?.response?.details?.email,
        phone_no: data?.response?.details?.phone_no
          ? data?.response?.details?.phone_no
          : null,
        country: data?.response?.details?.country
          ? {
              id: data?.response?.details?.country?.id,
              name: data?.response?.details?.country?.name,
              code: data?.response?.details?.country?.code,
              country_code: data?.response?.details?.country?.country_code,
            }
          : null,
        company_type: data?.response?.details?.company_type
          ? {
              id: data?.response?.details?.company_type?.id,
              name: data?.response?.details?.company_type?.name,
            }
          : null,
      })
    } catch (error) {
      console.log(error)
    } finally {
      setLoading((prev) => ({ ...prev, gettingUser: false }))
    }
  }
  const { user: me } = useSelector((state) => state.appReducer)

  if (watch('role')) console.log(watch('role'))

  const handleUser = async (formData) => {
    console.log(formData)
    let params = {
      first_name: formData?.first_name,
      last_name: formData?.last_name,
      email: formData?.email,
      password: formData?.password,
      confirm_password: formData?.confirm_password,
      role: formData?.role,
    }
    if (formData?.phone_no) {
      params = { ...params, phone_no: formData?.phone_no ?? '' }
    }
    if (formData?.country) {
      params = { ...params, country_id: formData?.country?.id ?? '' }
    }
    if (formData?.company_type) {
      params = {
        ...params,
        company_type_id: formData?.company_type?.id,
      }
    }
    try {
      setLoading((prev) => ({ ...prev, updatingUser: true }))
      const { data } = await ApiManager({
        path: userId ? `/users/update/${userId[0]}` : `/users/create`,
        method: userId ? 'patch' : 'post',
        params: params,
      })
      showToast(data?.message, 'success')
      router.back()
    } catch (error) {
      console.log(error, 'error')
      if (error?.status === 422 && error?.response?.data?.details) {
        Object.entries(error?.response?.data?.details).forEach(
          ([field, message]) => {
            setError(field, { type: 'server', message })
          }
        )
      } else {
        showToast(
          error?.response?.data?.message ||
            error?.message ||
            'Something went wrong',
          'error'
        )
      }
    } finally {
      setLoading((prev) => ({ ...prev, updatingUser: false }))
    }
  }

  useEffect(() => {
    if (userId) {
      fetchUser()
    }
  }, [])

  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />

      <SectionWrapper>
        <Stack
          direction={'row'}
          width={'100%'}
          data-role="header"
          justifyContent={'space-between'}
        >
          <Stack direction={'row'} gap={1} alignItems={'center'}>
            <Typography variant="h4">
              {userId ? (
                isLoading.gettingUser ? (
                  <Skeleton variant="text" width={'150px'} />
                ) : isUpdate ? (
                  `Update ${
                    user?.role?.slice(0, 1).toUpperCase() + user?.role?.slice(1)
                  }`
                ) : (
                  `${
                    user?.role?.slice(0, 1).toUpperCase() + user?.role?.slice(1)
                  }`
                )
              ) : (
                'Create User'
              )}
            </Typography>
            {userId && (
              <Chip
                label={
                  isLoading.gettingUser ? (
                    <Skeleton variant="text" width={'30px'} />
                  ) : (
                    user?.status?.slice(0, 1).toUpperCase() +
                      user?.status?.slice(1) || '--'
                  )
                }
                color={
                  isLoading.gettingUser
                    ? 'default'
                    : user?.status === 'active'
                    ? 'success'
                    : 'error'
                }
                size="small"
                sx={{ borderRadius: '2px', color: 'white' }}
              />
            )}
          </Stack>
          <IconButton
            sx={{ display: !userId && 'none' }}
            disabled={isLoading.gettingUser || !userId}
            onClick={() => setIsUpdate(!isUpdate)}
          >
            {isUpdate ? <Clear /> : <Edit />}
          </IconButton>
        </Stack>
        <Stack data-role="content">
          {isLoading.gettingUser ? (
            <Stack
              justifyContent={'center'}
              alignItems={'center'}
              height={'100%'}
            >
              <CircularProgress />
            </Stack>
          ) : (
            <Stack>
              <Grid2
                container
                width={'100%'}
                spacing={4}
                component={'form'}
                onSubmit={handleSubmit(handleUser)}
              >
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <Typography fontWeight={'bold'}>First Name</Typography>
                  <Stack direction={'row'} gap={0.5}>
                    <EditableField
                      value={user?.first_name}
                      edit={isUpdate}
                      name="first_name"
                      variant="standard"
                      control={control}
                      errors={errors}
                      disabled={isLoading.updatingUser}
                    />
                  </Stack>
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <Typography fontWeight={'bold'}>Last Name</Typography>
                  <Stack direction={'row'} gap={0.5}>
                    <EditableField
                      value={user?.last_name}
                      edit={isUpdate}
                      name="last_name"
                      variant="standard"
                      control={control}
                      errors={errors}
                      disabled={isLoading.updatingUser}
                    />
                  </Stack>
                </Grid2>
                <Grid2 size={{ xs: 12, md: 6 }}>
                  <Typography fontWeight={'bold'}>Email</Typography>
                  <EditableField
                    value={user?.email}
                    edit={isUpdate}
                    name="email"
                    variant="standard"
                    control={control}
                    errors={errors}
                    disabled={isLoading.updatingUser}
                  />
                </Grid2>
                {userId &&
                  (me?.role === 'admin' || me?.role === 'super_admin') && (
                    <Grid2 size={{ xs: 12, md: 6 }}>
                      <Typography fontWeight={'bold'}>Country</Typography>
                      <EditableField
                        type="autocomplete"
                        edit={isUpdate}
                        name="country"
                        control={control}
                        errors={errors}
                        value={watch('country')?.name}
                        variant="standard"
                        secondaryValue={
                          watch('country')
                            ? {
                                id: watch('country')?.id,
                                name: watch('country')?.name,
                                code: watch('country_id')?.code,
                                country_code: watch('country_id')?.country_code,
                              }
                            : null
                        }
                        onChange={() =>
                          setValue(
                            'phone_no',
                            watch('country')?.country_code + ' '
                          )
                        }
                        disabled={isLoading.updatingUser}
                      />
                    </Grid2>
                  )}
                {userId && (
                  <Grid2 size={{ xs: 12, md: 6 }}>
                    <Typography fontWeight={'bold'}>Phone</Typography>
                    <EditableField
                      value={user?.phone_no}
                      edit={isUpdate}
                      name="phone_no"
                      variant="standard"
                      control={control}
                      errors={errors}
                      disabled={isLoading.updatingUser}
                    />
                  </Grid2>
                )}
                {!userId && (
                  <Grid2 size={{ xs: 12, md: 6 }}>
                    <Typography fontWeight={'bold'}>Role</Typography>
                    <InputField
                      type="select"
                      options={createUserSelectOptions[me?.role]}
                      name="role"
                      variant="standard"
                      size="small"
                      control={control}
                      errors={errors}
                    />
                  </Grid2>
                )}
                {user?.role === 'organization' && (
                  <Grid2 size={{ xs: 12, md: 6 }}>
                    <Typography fontWeight={'bold'}>Type</Typography>
                    <EditableField
                      type="autocomplete"
                      edit={isUpdate}
                      name="company_type"
                      url={`/company-type/`}
                      control={control}
                      errors={errors}
                      secondaryValue={
                        watch('company_type')
                          ? {
                              id: watch('company_type')?.id,
                              name: watch('company_type')?.name,
                            }
                          : null
                      }
                      value={watch('company_type')?.name}
                      variant="standard"
                      disabled={isLoading.updatingUser}
                    />
                  </Grid2>
                )}
                {!userId && (
                  <>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                      <Typography fontWeight="bold">Password</Typography>
                      <InputField
                        name="password"
                        type="password"
                        variant="standard"
                        control={control}
                      />
                    </Grid2>
                    <Grid2 size={{ xs: 12, md: 6 }}>
                      <Typography fontWeight="bold">
                        Confirm Password
                      </Typography>
                      <InputField
                        // control="control"
                        name="confirm_password"
                        type="password"
                        variant="standard"
                        control={control}
                      />
                    </Grid2>
                  </>
                )}
                {isUpdate && (
                  <Grid2 size={{ xs: 12 }} alignSelf={'end'}>
                    <UiButton
                      type="submit"
                      variant="contained"
                      text={
                        userId
                          ? isLoading.updatingUser
                            ? 'Updating...'
                            : 'Update'
                          : 'Create'
                      }
                      fullWidth
                      isLoading={isLoading.updatingUser}
                    />
                  </Grid2>
                )}
              </Grid2>
            </Stack>
          )}
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}
