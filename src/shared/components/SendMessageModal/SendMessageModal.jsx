import InputField from '@/shared/form-control/InputField'
import ModalWrapper from '@/shared/pure-components/ModalWrapper/ModalWrapper'
import { Button, Stack, Typography } from '@mui/material'
import React from 'react'
import UiButton from '../UiButton'

const SendMessageModal = ({
  open = false,
  handleChange = () => {},
  setOpen = () => {},
  isLoading = false,
  setValue = () => {},
}) => {
  const onClose = () => {
    setOpen(false)
  }
  return (
    <ModalWrapper open={open} onClose={onClose} showCloseIcon={false}>
      <Stack gap={2}>
        <Typography variant="h6" fontWeight="bold">
          Send Message
        </Typography>
        <InputField
          multiline
          onChange={(e) => setValue(e.target.value)}
          minRows={3}
          placeholder="Write something..."
        />
        <Stack
          direction={'row'}
          justifyContent={'flex-end'}
          alignItems={'center'}
          gap={1}
        >
          <UiButton text={'Cancel'} onClick={onClose} />
          <UiButton
            text={'Message'}
            onClick={handleChange}
            isLoading={isLoading}
            variant="contained"
            sx={{
              borderRadius: 7,
            }}
          />
        </Stack>
      </Stack>
    </ModalWrapper>
  )
}

export default SendMessageModal
