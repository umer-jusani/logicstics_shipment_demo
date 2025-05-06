import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js'
import { useEffect, useState } from 'react'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import UIButton from '@/shared/pure-components/button/button'
import ApiManager from '@/shared/hoc/useApiManager'
import { useSelector } from 'react-redux'

const SetupBankAccount = ({ clientSecret }) => {
  const stripe = useStripe()
  const elements = useElements()
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)

  const handleOpen = () => setOpen(true)
  const handleClose = () => setOpen(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!stripe || !elements) return

    setLoading(true)

    const { setupIntent, error } = await stripe.confirmSetup({
      elements,
      confirmParams: {
        return_url:
          process.env.NEXT_PUBLIC_BASE_URL + 'organization/manage-bank-account',
      },
    })

    if (error) {
      console.error(error.message)
    } else {
      handleClose() // Close modal on success
    }

    setLoading(false)
  }

  return (
    <>
      <UIButton callback={handleOpen} variant="contained" color="primary">
        Connect Bank Account
      </UIButton>
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          Connect Your Bank Account
          <IconButton
            aria-label="close"
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
            <PaymentElement
              options={{
                paymentMethodType: 'us_bank_account',
                layout: {
                  type: 'tabs',
                  defaultCollapsed: false,
                },
              }}
            />
            <DialogActions sx={{ marginTop: 3 }}>
              <button
                type="button"
                onClick={handleClose}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#fff',
                  color: '#0570de',
                  border: '1px solid #0570de',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  marginRight: '10px',
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!stripe || loading}
                style={{
                  padding: '10px 20px',
                  backgroundColor: '#0570de',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: !stripe || loading ? 'not-allowed' : 'pointer',
                  opacity: !stripe || loading ? 0.7 : 1,
                }}
              >
                {loading ? 'Processing...' : 'Save Bank Account'}
              </button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </>
  )
}

export default SetupBankAccount
