import React from 'react'
import ModalWrapper from '../pure-components/ModalWrapper/ModalWrapper'
import { Rating, Stack, TextField, Typography } from '@mui/material'
import UiButton from './UiButton'
import { addRating } from '../constant/constant'
import { useDispatch, useSelector } from 'react-redux'
import { setRatingModal } from '@/store/reducer'
import { useToast } from '@/shared/context/ToastContext'

const RatingModal = ({
  openRatingModal,
  setReviewMessage,
  reviewMessage,
  rating,
}) => {
  const dispatch = useDispatch()
  const { ratingModal } = useSelector((state) => state.appReducer)
  const { showToast } = useToast()

  async function handleSubmit() {
    let res = await addRating({
      given_to_id: ratingModal?.given_to_id,
      tender_id: ratingModal?.tender_id,
      rating: ratingModal?.rating,
      review: ratingModal?.reviewMessage,
    })
    if (res?.message !== 'Rating Failed') {
      dispatch(setRatingModal({ status: false, rating: 0, reviewMessage: '' }))
      showToast('Review Added Successfully', 'success')
    } else {
      showToast('Adding Review Failed', 'error')
    }
  }

  return (
    <ModalWrapper
      open={ratingModal?.status}
      showImageUploader={false}
      size="sm"
      onClose={() => {
        dispatch(
          setRatingModal({ status: false, rating: 0, reviewMessage: '' })
        )
      }}
    >
      <Stack spacing={3} p={2}>
        <Typography variant="h5" fontWeight="bold">
          Rate this Company
        </Typography>
        <Rating
          value={rating}
          precision={1}
          onChange={(_, newValue) =>
            dispatch(setRatingModal({ rating: newValue }))
          }
          sx={{ color: '#FFD700', fontSize: '2rem' }}
        />
        <TextField
          multiline
          rows={4}
          placeholder="Write your review here..."
          value={reviewMessage}
          onChange={(e) =>
            dispatch(setRatingModal({ reviewMessage: e?.target?.value }))
          }
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2,
            },
          }}
        />
        <Stack
          direction="row"
          spacing={2}
          justifyContent="space-between"
          alignItems="center"
        >
          <Typography variant="body1" color="text.secondary">
            Your Rating: {rating}
          </Typography>
          <UiButton
            text="Submit"
            variant="contained"
            onClick={handleSubmit}
            sx={{
              borderRadius: 2,
              px: 4,
              bgcolor: '#3b82f6',
              '&:hover': { bgcolor: '#2563eb' },
              textTransform: 'none',
              fontWeight: 'medium',
            }}
          />
        </Stack>
      </Stack>
    </ModalWrapper>
  )
}

export default RatingModal
