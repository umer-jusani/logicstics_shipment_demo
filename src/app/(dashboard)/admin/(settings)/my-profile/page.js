'use client'
import { EditIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import AvatarWithImageUpload from '@/shared/components/AvatarWithImageUpload'
import RefreshTimeZone from '@/shared/components/RefreshTimeZone'
import UiButton from '@/shared/components/UiButton'
import { FLOW_SPACER } from '@/shared/constant/constant'
import { useToast } from '@/shared/context/ToastContext'
import EditableField from '@/shared/form-control/EditableField'
import InputField from '@/shared/form-control/InputField'
import ApiManager from '@/shared/hoc/useApiManager'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import profileSchema from '@/shared/schemas/profileSchema'
import { setUser } from '@/store/reducer'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  CachedOutlined,
  CameraAltOutlined,
  Clear,
  Edit,
  FormatIndentDecreaseTwoTone,
  Save,
} from '@mui/icons-material'
import {
  Avatar,
  Box,
  Chip,
  CircularProgress,
  Divider,
  Grid,
  Grid2,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'

const MyProfile = () => {
  const { user } = useSelector((state) => state.appReducer)
  const [edit, setEdit] = useState(false)
  const [loading, setLoading] = useState(false)
  const { showToast } = useToast()
  const dispatch = useDispatch()
  // const handleSave = () => {
  //   setEdit(false);
  // };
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
                  {user?.first_name || '-'} {user?.last_name || '-'}
                </Typography>

                <Typography variant="body2">{user?.email}</Typography>
              </Stack>
            </Stack>

            <RefreshTimeZone />
          </Stack>

          <Divider />

          <PersonalInformation />

          {/* <Divider /> */}

          {/* <CompanyInformation /> */}
          {/* <Divider /> */}
          {/* <Preferences /> */}
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default MyProfile

const PersonalInformation = () => {
  const { user } = useSelector((state) => state.appReducer)
  const { showToast } = useToast()
  const dispatch = useDispatch()
  const [initailRender, setInitailRender] = useState(true)
  const [edit, setEdit] = useState(false)
  const {
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = useForm({
    resolver: yupResolver(profileSchema),
  })
  useEffect(() => {
    if (user) {
      reset({
        first_name: user?.first_name || '--',
        last_name: user?.last_name || '--',
        email: user?.email || '--',
        phone_no: user?.phone_no || '',
        country_id: {
          id: user?.country?.id,
          name: user?.country?.name,
          code: user?.country?.code,
          country_code: user?.country?.country_code,
        },
      })
    }
  }, [user, reset])

  const handleSave = async (formData) => {
    console.log('formData', formData)
    formData.country_id = formData.country_id?.id || null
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
        error?.response?.data?.message || 'Something went wrong',
        'error'
      )
    }
    setEdit(false)
  }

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
        <Grid2 size={{ xs: 12, sm: 6 }}>
          {edit ? (
            <Stack direction={'row'} gap={1}>
              <Stack>
                <Typography fontWeight="bold">First Name</Typography>
                <InputField
                  sx={{ minWidth: '150px' }}
                  name="first_name"
                  size="small"
                  control={control}
                  error={errors.first_name}
                />
              </Stack>
              <Stack>
                <Typography fontWeight="bold">Last Name</Typography>
                <InputField
                  sx={{ minWidth: '150px' }}
                  name="last_name"
                  size="small"
                  control={control}
                  error={errors.last_name}
                />
              </Stack>
            </Stack>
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
          <Typography fontWeight="bold">Country</Typography>
          <EditableField
            edit={edit}
            value={watch('country_id')?.name || '--'}
            secondaryValue={
              user?.country?.id
                ? {
                    id: watch('country_id')?.id,
                    name: watch('country_id')?.name,
                    code: watch('country_id')?.code,
                    country_code: watch('country_id')?.country_code,
                  }
                : null
            }
            onChange={() =>
              setValue('phone_no', watch('country_id')?.country_code + ' ')
            }
            name="country_id"
            size="small"
            type="autocomplete"
            url="/country?page=1&per_page=250"
            control={control}
          />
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
        {edit && (
          <>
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
        <Grid2 xs={6} size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Company Name</Typography>
          <Typography variant="body2">{user?.company_name || '--'}</Typography>
        </Grid2>
        <Grid2 xs={6} size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Bussiness Type</Typography>
          <Typography variant="body2">{user?.business_type || '--'}</Typography>
        </Grid2>

        <Grid2 xs={6} size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Email Address</Typography>
          <Typography variant="body2">{user?.email || '--'}</Typography>
        </Grid2>
        <Grid2 xs={6} size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Phone</Typography>
          <Typography variant="body2">{user?.phone || '--'}</Typography>
        </Grid2>

        <Grid2 xs={6} size={{ xs: 12, sm: 6 }}>
          <Typography fontWeight="bold">Lorem Ipsum</Typography>
          <Typography variant="body2">{user?.city || '--'}</Typography>
        </Grid2>
      </Grid2>
    </Stack>
  )
}

const Preferences = () => {
  const handleDelete = () => {
    console.info('You clicked the delete icon.')
  }

  return (
    <Stack spacing={3}>
      {/* Header with Edit Icon */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h6" fontWeight="bold">
          Preferences
        </Typography>
        <IconButton size="small">
          <EditIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Personal Information Grid */}
      <Stack direction={'row'} gap={1.4} flexWrap={'wrap'}>
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
        <Chip
          label="Industry"
          variant="outlined"
          color="default"
          onDelete={handleDelete}
        />
      </Stack>
    </Stack>
  )
}
