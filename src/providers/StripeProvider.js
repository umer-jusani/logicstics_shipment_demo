'use client'
import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'

// Make sure to replace this with your actual publishable key
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) // Replace with your actual key

const StripeProvider = ({ children, options }) => {
  const appearance = {
    theme: 'stripe',
    variables: {
      colorPrimary: '#0570de',
    },
  }

  return (
    <Elements
      stripe={stripePromise}
      options={{
        ...options,
        appearance,
      }}
    >
      {children}
    </Elements>
  )
}

export default StripeProvider
