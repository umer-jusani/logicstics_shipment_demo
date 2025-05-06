import { Button, CircularProgress } from '@mui/material'

const UiButton = ({ text, isLoading, disabled, ...props }) => {
  return (
    <Button
      {...props}
      startIcon={isLoading ? <CircularProgress size={20} /> : null}
      disabled={isLoading || disabled}
    >
      {text}
    </Button>
  )
}

export default UiButton
