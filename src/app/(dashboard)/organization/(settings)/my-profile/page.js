'use client'
import { EditIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import AvatarWithImageUpload from '@/shared/components/AvatarWithImageUpload'
import RefreshTimeZone from '@/shared/components/RefreshTimeZone'
import UiAutoComplete from '@/shared/components/UiAutoComplete'
import UiButton from '@/shared/components/UiButton'
import { FLOW_SPACER } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import EditableField from '@/shared/form-control/EditableField'
import InputField from '@/shared/form-control/InputField'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import profileSchema from '@/shared/schemas/profileSchema'
import resetPasswordSchema from '@/shared/schemas/resetPasswordSchema'
import { setUser } from '@/store/reducer'
import { yupResolver } from '@hookform/resolvers/yup'
import { Add, Clear } from '@mui/icons-material'
import {
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Grid2,
  IconButton,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'

const MyProfile = () => {
  const { user } = useSelector((state) => state.appReducer)

  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />

      <SectionWrapper>
        <Stack data-role="header">
          <Typography variant="h5" fontWeight={'bold'}>
            My Profile
          </Typography>
        </Stack>

        <Stack data-role="content" spacing={{ md: 4, xs: 3 }}>
          {/* Image && Title */}
          <Stack
            direction="row"
            spacing={2}
            alignItems="center"
            justifyContent="space-between"
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <AvatarWithImageUpload
                src={user?.profile_image?.url}
                alt={user?.first_name || '-'}
                size="small"
              />
              <Stack>
                <Typography variant="subtitle1" fontWeight="bold">
                  {user?.first_name || '--'} {user?.last_name || '--'}
                </Typography>
                <Typography variant="body2" color="textDisabled">
                  {user?.email || '--'}
                </Typography>
              </Stack>
            </Stack>

            <RefreshTimeZone />
          </Stack>

          <Divider />

          <PersonalInformation />

          {/* <Divider /> */}

          {/* <CompanyInformation /> */}
          <Divider />
          <Preferences />
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default MyProfile

const PersonalInformation = () => {
  const { user } = useSelector((state) => state.appReducer)
  const [edit, setEdit] = useState(false)
  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(profileSchema),
  })
  const dispatch = useDispatch()
  const { showToast } = useToast()
  const handleSave = async (formData) => {
    try {
      const { data } = await ApiManager({
        method: 'patch',
        path: `/users/update/${user?.id}`,
        params: formData,
      })
      showToast(data?.message)
      dispatch(setUser({ ...data?.response?.details }))
    } catch (error) {
      console.log('error', error)
      showToast(
        error?.response?.data?.message ||
          error?.message ||
          'Something went wrong',
        'error'
      )
    }
    setEdit(false)
  }
  useEffect(() => {
    if (user) {
      reset({
        first_name: user?.first_name || '--',
        last_name: user?.last_name || '--',
        email: user?.email || '--',
        phone_no: user?.phone_no || '',
        country_id: { id: user?.country?.id, name: user?.country?.name },
      })
    }
  }, [user, reset])
  return (
    <Stack spacing={3}>
      {/* Header with Edit Icon */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight="bold">
          Personal Information
        </Typography>
        <Tooltip title={edit ? 'Save' : 'Edit'} arrow placement="top">
          {edit ? (
            <IconButton size="small" onClick={() => setEdit(false)}>
              <Clear fontSize="small" />
            </IconButton>
          ) : (
            <Box
              size="small"
              borderRadius={20}
              width={24}
              height={24}
              padding={2}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'text.disabled',
                '&:hover': {
                  backgroundColor: 'background.paper',
                },
              }}
              onClick={() => setEdit(true)}
            >
              <EditIcon fontSize="small" />
            </Box>
          )}
        </Tooltip>
      </Box>

      {/* Personal Information Grid */}
      <Grid2
        container
        spacing={{ md: 3, xs: 1.5 }}
        component={'form'}
        onSubmit={handleSubmit(handleSave)}
      >
        <Grid2 size={{ xs: 6 }}>
          {edit ? (
            <>
              <Stack direction={'row'} gap={1}>
                <Stack>
                  <Typography fontWeight="bold">First Name</Typography>
                  <InputField
                    sx={{ minWidth: '150px' }}
                    name="first_name"
                    size="small"
                    control={control}
                    error={errors?.first_name}
                  />
                </Stack>
                <Stack>
                  <Typography fontWeight="bold">Last Name</Typography>
                  <InputField
                    sx={{ minWidth: '150px' }}
                    name="last_name"
                    size="small"
                    control={control}
                    error={errors?.last_name}
                  />
                </Stack>
              </Stack>
            </>
          ) : (
            <>
              <Typography fontWeight="bold">Full Name</Typography>
              <Typography variant="body2">
                {user?.first_name || '--'} {user?.last_name || '--'}
              </Typography>
            </>
          )}
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Phone</Typography>
          <EditableField
            edit={edit}
            value={user?.phone_no || '--'}
            name="phone_no"
            size="small"
            control={control}
          />
        </Grid2>

        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Email Address</Typography>
          <EditableField
            edit={edit}
            value={user?.email || '--'}
            name="email"
            size="small"
            control={control}
            disabled={true}
          />
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight={'bold'}>Type</Typography>
          <EditableField
            type="autocomplete"
            edit={edit}
            name="company_type_id"
            url={`/company-type/`}
            control={control}
            errors={errors}
            secondaryValue={
              user?.company_type?.id
                ? {
                    id: user?.company_type?.id,
                    name: user?.company_type?.name,
                  }
                : null
            }
            value={user?.company_type?.name}
            // disabled={isLoading.updatingUser}
          />
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Country</Typography>
          <EditableField
            edit={edit}
            value={user?.country?.name || '--'}
            secondaryValue={
              user?.country?.id
                ? { id: user?.country?.id, name: user?.country?.name }
                : null
            }
            name="country_id"
            size="small"
            type="autocomplete"
            url="/country?page=1&per_page=250"
            control={control}
          />
        </Grid2>

        {edit && (
          <>
            <Grid2 size={{ xs: 0, sm: 6 }}></Grid2>
            <Grid2 size={{ xs: 0, sm: 6 }}></Grid2>
            <Grid2 size={{ xs: 12, sm: 6 }}>
              <UiButton
                variant="contained"
                size="small"
                type="submit"
                fullWidth
                text={'Save'}
              />
            </Grid2>
          </>
        )}
      </Grid2>
    </Stack>
  )
}

const CompanyInformation = () => {
  const { user } = useSelector((state) => state.appReducer)
  return (
    <Stack spacing={3}>
      {/* Header with Edit Icon */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight="bold">
          Company Information
        </Typography>
        <IconButton size="small">
          <EditIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Personal Information Grid */}
      <Grid2 container spacing={{ md: 3, xs: 1.5 }}>
        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Company Name</Typography>
          <Typography variant="body2">{user?.company_name || '--'}</Typography>
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Bussiness Type</Typography>
          <Typography variant="body2">{user?.business_type || '--'}</Typography>
        </Grid2>

        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Email Address</Typography>
          <Typography variant="body2">{user?.email || '--'}</Typography>
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Phone</Typography>
          <Typography variant="body2">{user?.phone || '--'}</Typography>
        </Grid2>

        <Grid2 size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Lorem Ipsum</Typography>
          <Typography variant="body2">{user?.city || '--'}</Typography>
        </Grid2>
      </Grid2>
    </Stack>
  )
}

const Preferences = () => {
  const [industry, setIndustry] = useState(null)
  const { showToast } = useToast()
  const { user } = useSelector((state) => state.appReducer)
  const [edit, setEdit] = useState(false)
  const [error, setError] = useState(null)
  const [preference, setPreference] = useState([])
  const [loading, setLoading] = useState({
    gettingPreference: true,
    addPreference: false,
    deletePreference: null,
  })
  const handleDelete = async (id) => {
    try {
      setLoading((prev) => ({ ...prev, deletePreference: id }))
      let { data } = await ApiManager({
        path: `/users/${user?.id}/industry/${id}`,
        method: 'delete',
      })
      showToast(data?.message)
      setPreference(preference?.filter((pref) => pref?.id !== id))
    } catch (error) {
      console.log(error, 'deleted')
    } finally {
      setLoading((prev) => ({ ...prev, deletePreference: null }))
    }
  }
  const handlePreference = async () => {
    if (industry) {
      try {
        setLoading((prev) => ({ ...prev, addPreference: true }))
        const { data } = await ApiManager({
          path: `/users/${user?.id}/industry/${industry?.id}`,
          method: 'post',
        })
        setPreference((prev) => [...prev, data?.response?.details?.industry])
        showToast(data?.message, 'success', 1000)
        setIndustry(null)
      } catch (error) {
        console.log(error, 'handlePreference')
        showToast(
          error?.response?.data?.message ||
            error?.message ||
            'Something went wrong.',
          'error',
          1000
        )
      } finally {
        setLoading((prev) => ({ ...prev, addPreference: false }))
      }
    } else {
      setError('Kindly select preference first.')
    }
  }
  useEffect(() => {
    ;(async function () {
      try {
        setLoading((prev) => ({ ...prev, gettingPreference: true }))
        let { data } = await ApiManager({
          path: `/industry?page=1&per_page=100&user_id=${user?.id}&only_include_mine=true`,
        })
        setPreference([...data?.response?.details])
      } catch (error) {
        console.log(error, 'getting preference')
      } finally {
        setLoading((prev) => ({ ...prev, gettingPreference: false }))
      }
    })()
  }, [])
  return (
    <Stack spacing={3}>
      {/* Header with Edit Icon */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight="bold">
          Preference
        </Typography>
        <Tooltip title={edit ? 'Save' : 'Edit'} arrow placement="top">
          {edit ? (
            <IconButton size="small" onClick={() => setEdit(false)}>
              <Clear fontSize="small" />
            </IconButton>
          ) : (
            <Box
              size="small"
              borderRadius={20}
              width={24}
              height={24}
              padding={2}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'text.disabled',
                '&:hover': {
                  backgroundColor: 'background.paper',
                },
              }}
              onClick={() => setEdit(true)}
            >
              <Add fontSize="small" />
            </Box>
          )}
        </Tooltip>
      </Box>

      {/* Personal Information Grid */}
      <Stack direction={'row'} gap={1.4} flexWrap={'wrap'}>
        {loading?.gettingPreference ? (
          Array(4)
            .fill(null)
            ?.map((_, index) => (
              <Skeleton
                variant="rounded"
                width={80} // Adjust width based on Chip size
                height={32} // Adjust height based on Chip size
                key={index}
                sx={{ borderRadius: 10 }}
              />
            ))
        ) : preference?.length ? (
          preference?.map((data, key) => (
            <Chip
              label={data?.name || '--'}
              variant="outlined"
              color="default"
              key={key}
              onDelete={() => handleDelete(data?.id)}
              deleteIcon={
                loading?.deletePreference === data?.id ? (
                  <CircularProgress size={18} />
                ) : undefined
              }
              disabled={loading?.deletePreference === data?.id} // Disable while loading
            />
          ))
        ) : (
          <Typography color="text.disabled">No Preferences Yet!</Typography>
        )}
      </Stack>
      <Grid2 container spacing={2}>
        {edit && (
          <Grid2 size={{ xs: 12 }}>
            <UiAutoComplete
              url={`/industry?page=1&per_page=250&status=active&exclude_mine=true&user_id=${user?.id}`}
              size="small"
              value={industry}
              onChange={(e) => setIndustry(e)}
            />
            {error && (
              <Typography variant="body2" color="error">
                {error}
              </Typography>
            )}
          </Grid2>
        )}
        {industry && (
          <>
            <Grid2 size={{ xs: 8 }}></Grid2>
            <Grid2 size={{ xs: 4 }}>
              <Button
                fullWidth
                variant="outlined"
                loading={loading?.addPreference}
                onClick={handlePreference}
              >
                Add
              </Button>
            </Grid2>
          </>
        )}
      </Grid2>
    </Stack>
  )
}
