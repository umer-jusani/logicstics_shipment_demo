import React from 'react'
import { Modal, Backdrop, Fade, Box } from '@mui/material'
import { PlaceHolder } from '@/assests'

const ImagePreviewModal = ({ open, image, setOpenImg, setSelectedImage }) => {
  const handleImageClose = () => {
    setOpenImg(false)
    setSelectedImage(null)
  }

  return (
    <Modal
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // backgroundColor: 'rgba(0, 0, 0, 0.8)',
      }}
      open={open}
      onClose={handleImageClose}
      closeAfterTransition
    >
      <Fade in={open}>
        <Box
          component="img" // Renders as an <img> tag
          src={image !== undefined ? image : PlaceHolder?.src} // Fallback to PlaceHolder if image.src is undefined
          alt="Preview"
          sx={{
            outline: 'none',
            maxHeight: '90%',
            maxWidth: '90%',
          }}
        />
      </Fade>
    </Modal>
  )
}

export default ImagePreviewModal
