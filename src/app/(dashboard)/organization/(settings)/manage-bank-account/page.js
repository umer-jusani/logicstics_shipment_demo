'use client'
import StripeProvider from '@/providers/StripeProvider'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import SetupBankAccount from '@/shared/components/SetUpBankAccount/setUpBankAccount'
import { FLOW_SPACER } from '@/shared/constant/constant'
import ApiManager from '@/shared/hoc/useApiManager'
import ProfileProgress from '@/shared/pure-components/progress-bar/ProfileProgress'
import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import StarIcon from '@mui/icons-material/Star'
import { Card, CardContent, IconButton, Stack, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useEffect, useRef, useState } from 'react'
import { useSelector } from 'react-redux'

const forms = [
  {
    id: 5,
    label: 'Account Type',
    placeholder: 'Account Type',
    type: 'select_box',
  },
  { id: 1, label: 'Account Holder Name', placeholder: 'Account Holder Name' },
  { id: 2, label: 'Account Number', placeholder: 'Account Number' },
  { id: 3, label: 'CVC', placeholder: 'CVC' },
  {
    id: 4,
    label: 'Expiry Date',
    type: 'date_picker',
    placeholder: 'Expiry Date',
  },
]

const Page = () => {
  const [direction, setDirection] = useState('next')
  const [answers, setAnswers] = useState(Array(forms.length).fill(''))
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const containerRef = useRef(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [clientSecret, setClientSecret] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [accountDetails, setAccountDetails] = useState(null)
  const { user } = useSelector((state) => state.appReducer)

  const getAccountDetails = async () => {
    if (!user?.id) return
    try {
      const { data } = await ApiManager({
        path: `/payment-methods`,
        method: 'get',
      })

      let objDetails = {}

      if (Array.isArray(data?.response?.details)) {
        objDetails = data?.response?.details?.find(
          (item) => item?.type == 'us_bank_account'
        )
      } else {
        objDetails = data?.response?.details
      }

      setAccountDetails(objDetails)
    } catch (error) {
      console.log(error, 'error')
    }
  }

  useEffect(() => {
    if (user?.payment_method_status == 'provided') {
      getAccountDetails()
    }
  }, [user])

  const handleDatePicker = (date) => {
    dayjs(date).startOf('d').toISOString()
    const formattedDate = date ? dayjs(date).format('YYYY-MM-DD') : null
    setSelectedDate(date)
  }

  const handleChange = (index, value) => {
    const newAnswers = [...answers]
    newAnswers[index] = value
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (
      typeof answers[currentQuestion] == 'string'
        ? answers[currentQuestion].trim() !== ''
        : answers[currentQuestion]
    ) {
      setDirection('next')
      setTimeout(() => {
        setCurrentQuestion((prev) => prev + 1)
        containerRef.current.children[currentQuestion + 1]
      }, 0)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setDirection('back')
      setTimeout(() => {
        setCurrentQuestion((prev) => prev - 1)
        containerRef.current.children[currentQuestion - 1]?.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        })
      }, 0)
    }
  }

  const getClientSecret = async () => {
    setIsLoading(true)
    setError(null)
    try {
      const { data } = await ApiManager({
        path: '/payment-methods',
        method: 'post',
        params: {
          payment_method_types: ['us_bank_account'],
        },
      })

      if (data?.response?.details?.setup_intent_client_secret) {
        setClientSecret(data.response.details.setup_intent_client_secret)
      } else {
        setError('No client secret received from API')
        console.error('No client secret received from API')
      }
    } catch (error) {
      setError(error.message || 'Error fetching client secret')
      console.error('Error fetching client secret:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getClientSecret()
  }, [])

  const options = {
    clientSecret,
    appearance: {
      theme: 'stripe',
    },
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    // You can add a toast notification here if you want
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* <BackButton /> */}

      <SectionWrapper>
        <Stack data-role="header">
          <Typography variant="h5" fontWeight={'bold'}>
            My Profile
          </Typography>
        </Stack>

        <Stack data-role="content">
          {/* ProgressBar */}
          <Stack mb={3} spacing={1} mr={12}>
            <ProfileProgress isCompleteProfileBtn={true} />
            <Typography variant="subtitle2" color="textDisabled">
              You're almost there!
            </Typography>
          </Stack>

          <Stack
            direction={'column'}
            spacing={2}
            justifyContent={'left'}
            alignItems={'start'}
          >
            <Stack pb={3}>
              <Typography variant="h6" fontWeight={'bold'}>
                {accountDetails
                  ? 'Bank Account Details'
                  : 'Connect Your Bank Account'}
              </Typography>
              <Typography variant="caption">
                We use Stripe to process payments. Your bank account will be
                used to charge for future payments when post a tender.
              </Typography>
            </Stack>
          </Stack>

          {/* Connect Your Bank Account */}
          <Stack
            direction={'column'}
            spacing={2}
            justifyContent={'left'}
            alignItems={'start'}
          >
            <Stack width="100%" alignItems={'flex-start'}>
              {accountDetails ? (
                <Card
                  sx={{
                    width: '100%',
                    maxWidth: 400,
                    background:
                      'linear-gradient(to right,  #0090f3 -20%,rgb(114, 180, 228) 100%)',
                    color: 'white',
                    borderRadius: '16px',
                    position: 'relative',
                    overflow: 'visible',
                  }}
                >
                  {accountDetails?.is_default && (
                    <StarIcon
                      sx={{
                        position: 'absolute',
                        top: -10,
                        right: -10,
                        color: '#FFD700',
                        backgroundColor: 'white',
                        borderRadius: '50%',
                        padding: '2px',
                      }}
                    />
                  )}
                  <CardContent>
                    <Stack spacing={2}>
                      {/* Bank Logo and Name */}
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <AccountBalanceIcon sx={{ fontSize: 40 }} />
                        <Typography variant="h6">
                          {accountDetails.bank_name || 'STRIPE TEST BANK'}
                        </Typography>
                      </Stack>

                      {/* Account Number */}
                      <Stack spacing={0.5}>
                        <Typography variant="caption" sx={{ opacity: 0.8 }}>
                          Account Number
                        </Typography>
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <Typography variant="h6">
                            •••• •••• •••• {accountDetails.last4}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() =>
                              copyToClipboard(accountDetails.last4)
                            }
                            sx={{ color: 'white', opacity: 0.8 }}
                          >
                            <ContentCopyIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                      </Stack>

                      {/* Account Type */}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Stack spacing={0.5}>
                          <Typography variant="caption" sx={{ opacity: 0.8 }}>
                            Account Type
                          </Typography>
                          <Typography>
                            {accountDetails.type
                              ?.toUpperCase()
                              ?.replace('_', ' ')}
                          </Typography>
                        </Stack>
                        <Stack spacing={0.5}>
                          <Typography variant="caption" sx={{ opacity: 0.8 }}>
                            Added On
                          </Typography>
                          <Typography>
                            {new Date(
                              accountDetails.created_at
                            ).toLocaleDateString()}
                          </Typography>
                        </Stack>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              ) : (
                <>
                  {isLoading ? (
                    <div>Loading...</div>
                  ) : error ? (
                    <div style={{ color: 'red' }}>Error: {error}</div>
                  ) : clientSecret ? (
                    <StripeProvider options={options}>
                      <SetupBankAccount />
                    </StripeProvider>
                  ) : null}
                </>
              )}
            </Stack>
          </Stack>
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default Page
