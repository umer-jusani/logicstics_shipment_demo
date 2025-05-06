import React from 'react'
import { StarBorder as StarBorderIcon } from '@mui/icons-material'
import {
  Box,
  Card,
  CardContent,
  Divider,
  Stack,
  Typography,
  Skeleton,
  CardMedia,
  CardActionArea,
} from '@mui/material'
import UiButton from '../UiButton'
import { UICountdownTimer } from '..'
import { useRouter } from 'next/navigation'
import { PlaceHolder, tenderLogo } from '@/assests'
import Image from 'next/image'

const UiTenderCard = ({ tender = {}, loading }) => {
  if (loading) {
    return <LoadingVariant />
  }
  const router = useRouter()

  return (
    <Card
      sx={{
        boxShadow: 3,
        borderRadius: 2,
        bgcolor: 'background.default',
      }}
    >
      <CardActionArea
        onClick={() => router.push(`/organization/tenders/${tender?.id}`)}
      >
        <Box sx={{ position: 'relative' }}>
          {tender?.tender_image?.url ? (
            <CardMedia
              component="img"
              height="200"
              image={tender?.tender_image?.url}
              alt={tender.name}
              sx={{ objectFit: 'contain', bgcolor: 'primary.light' }}
              loading="lazy"
            />
          ) : (
            <Box
              style={{ width: '100%', height: '200px', position: 'relative' }}
            >
              <Image
                src={PlaceHolder}
                alt="placeholder"
                fill
                style={{ objectFit: 'cover' }}
              />
            </Box>
            // <Box
            //   sx={{
            //     height: 150,
            //     display: "flex",
            //     alignItems: "center",
            //     justifyContent: "center",
            //   }}
            // >
            //   <AccountCircleIcon sx={{ fontSize: 50, color: "gray" }} />
            // </Box>
          )}
          {/* <StarBorderIcon
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            color: "#1976d2",
            cursor: "pointer",
          }}
        /> */}
        </Box>
        <CardContent>
          <Stack
            spacing={2}
            height={'fit-content'}
            flex={1}
            alignSelf={'center'}
            width={'100%'}
          >
            <Typography variant="h6" color="text.secondary">
              {tender?.title}
            </Typography>

            <Stack
              direction="row"
              justifyContent={'space-between'}
              // border={'2px solid red'}
              py={1}
              sx={{ borderBlock: '2px dotted #DEDDF5' }}
            >
              <Typography
                variant="body2"
                fontWeight="bold"
                width={'min-content'}
                color="text.secondary"
              >
                Quantity
                <Typography component={'span'} variant="body2">
                  {' ' + (tender?.quantity ?? 1)}
                </Typography>
              </Typography>
              <Divider sx={{ border: '1px solid rgba(191, 190, 232, 1)' }} />
              <Typography variant="body2" color="green" fontWeight="bold">
                Target Price
                <Typography variant="body2" color="textPrimary">
                  ${tender?.tender_budget_amount}
                </Typography>
              </Typography>
            </Stack>

            <Typography variant="body2" color="rgba(0, 0, 0, 1)">
              <UICountdownTimer deadline={tender?.bid_deadline} />
            </Typography>
            {/* <UiButton text={'Submit A Bid'} variant="contained" size="medium" /> */}
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}

export default UiTenderCard

const LoadingVariant = () => {
  return (
    <Card
      sx={{
        boxShadow: 3,
        borderRadius: 2,
        bgcolor: 'background.default',
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <Skeleton variant="rectangular" height={150} width="100%" />
        {/* <StarBorderIcon
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            color: '#1976d2',
            cursor: 'pointer',
          }}
        /> */}
      </Box>
      <CardContent>
        <Stack
          spacing={2}
          height={'fit-content'}
          flex={1}
          alignSelf={'center'}
          width={'100%'}
        >
          <Skeleton variant="text" width="60%" height={24} />
          <Stack direction="row" justifyContent={'space-between'}>
            <Typography variant="body2" fontWeight="bold" width={'min-content'}>
              <Skeleton variant="text" width={50} />
              <Skeleton variant="text" width={30} />
            </Typography>
            <Divider sx={{ border: '1px solid rgba(191, 190, 232, 1)' }} />
            <Typography
              variant="body2"
              color="green"
              fontWeight="bold"
              width={'min-content'}
            >
              <Skeleton variant="text" width={50} />
              <Skeleton variant="text" width={40} />
            </Typography>
          </Stack>
          <Skeleton variant="text" width="40%" height={20} />
          <Skeleton
            variant="rectangular"
            width={120}
            height={36}
            sx={{ borderRadius: 2 }}
          />
        </Stack>
      </CardContent>
    </Card>
  )
}
