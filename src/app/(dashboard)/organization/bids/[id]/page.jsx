'use client'
import { ChatIcon, DeleteIcon, EditIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER, status } from '@/shared/constant/constant'
import UIButton from '@/shared/pure-components/button/button'
import { Button, Chip, Skeleton, Stack, Typography } from '@mui/material'
import Image from 'next/image'
import { Fragment, use, useEffect, useState } from 'react'
// import BasicTabs from "./TabPanel";
// import TableContainer from "@/shared/pure-components/table/TableContainer";
import { useTheme } from '@emotion/react'
import ApiManager from '@/shared/hoc/useApiManager'
import dayjs from 'dayjs'
import { formatNumber } from '@/shared/helper/formatNumber'
import BidModal from '@/shared/components/BidModal'
import { useRouter } from 'next/navigation'
import BackButton from '@/shared/pure-components/back-button/BackButton'

const BidView = ({ params }) => {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const { id } = use(params)
  const router = useRouter()

  useEffect(() => {
    getSingleBid()
  }, [])

  const getSingleBid = async () => {
    setLoading(true)
    try {
      const { data } = await ApiManager({
        path: `/bid/${id}`,
      })
      setData(data?.response?.details)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />

      {/* Heading */}
      <Typography variant="h4" fontWeight={'bold'}>
        Bid Details
      </Typography>

      <SectionWrapper>
        {/* header */}
        <Stack
          data-role="header"
          direction={'row'}
          alignItems={'center'}
          justifyContent="space-between"
          flex={1}
        >
          <Stack direction="row" spacing={2}>
            <UIButton
              variant="outlined"
              color=""
              disabled={data?.status !== 'created'}
              callback={() => setOpen(true)}
              startIcon={<EditIcon />}
            >
              Edit
            </UIButton>

            {/* {data?.status !== 'accepted' && (
              <UIButton variant="outlined" startIcon={<ChatIcon />}>
                Chat
              </UIButton>
            )} */}
          </Stack>
        </Stack>

        <Stack data-role="content" spacing={{ xs: 2, md: 6 }}>
          {/* first child */}
          <Stack
            direction={{ xs: 'column-reverse', sm: 'row' }}
            spacing={{ xs: 3, md: 6 }}
          >
            {/* Left Section (7 parts) */}
            <Stack flex={6} spacing={4}>
              <ContentContainer title="Bid" loading={loading}>
                <Stack spacing={0.8}>
                  {loading ? (
                    Array(3)
                      .fill()
                      .map((_, i) => {
                        return <InfoRow key={i} loading={loading} />
                      })
                  ) : (
                    <>
                      <InfoRow
                        title="Amount"
                        value={`$${formatNumber(data?.amount || 0)}`}
                      />
                      <InfoRow
                        title="Delivery Date"
                        value={dayjs(data?.delivery_date).format(
                          process.env.NEXT_PUBLIC_DATE_FORMAT
                        )}
                      />
                      <InfoRow title="Status">
                        {!!data?.status && (
                          <Chip
                            label={status[data?.status].label}
                            size="small"
                            sx={{
                              textTransform: 'capitalize',
                              bgcolor: status[data?.status].color,
                            }}
                          />
                        )}
                      </InfoRow>
                    </>
                  )}
                </Stack>
              </ContentContainer>

              <ContentContainer
                title="Tender"
                loading={loading}
                btnText={'View'}
                btnClick={() =>
                  router.push(`/organization/tenders/${data?.tender?.id}`)
                }
              >
                <Stack spacing={0.8}>
                  {loading ? (
                    Array(5)
                      .fill()
                      .map((_, i) => {
                        return <InfoRow key={i} loading={loading} />
                      })
                  ) : (
                    <>
                      <InfoRow
                        title="Title"
                        value={data?.tender?.title || '-'}
                      />
                      <InfoRow
                        title="Created By"
                        value={`${
                          data?.tender?.created_by?.first_name || '-'
                        } ${data?.tender?.created_by?.last_name || '-'}`}
                      />
                      <InfoRow
                        title="Deadline"
                        value={dayjs(data?.tender?.bid_deadline).format(
                          process.env.NEXT_PUBLIC_DATE_FORMAT
                        )}
                      />
                      <InfoRow
                        title="Budget Amount"
                        value={`$${formatNumber(
                          data?.tender?.tender_budget_amount || '-'
                        )}`}
                      />
                      <InfoRow title="Status">
                        {!!data?.tender?.tender_status && (
                          <Chip
                            label={status[data?.tender?.tender_status].label}
                            size="small"
                            sx={{
                              textTransform: 'capitalize',
                              bgcolor:
                                status[data?.tender?.tender_status].color,
                            }}
                          />
                        )}
                      </InfoRow>
                    </>
                  )}
                </Stack>
              </ContentContainer>
            </Stack>

            {/* Right Section (5 parts) */}
            <Stack
              flex={5}
              bgcolor={'primary.light'}
              sx={{ boxShadow: 3, borderRadius: 2 }}
              justifyContent={'center'}
            >
              <Image
                src={data?.tender?.tender_image?.url}
                height={0}
                width={0}
                sx={{
                  height: '100%',
                  width: '100%',
                }}
                layout="responsive"
              />
            </Stack>
          </Stack>
        </Stack>
      </SectionWrapper>
      <BidModal
        open={open}
        item={{
          id: data?.id,
          tender_id: data?.tender?.id,
          amount: formatNumber(data?.amount),
          delivery_date: data?.delivery_date,
          transport_provide: data?.transport_provide,
        }}
        isUpdate
        callBack={getSingleBid}
        onClose={() => setOpen(false)}
      />
    </Stack>
  )
}

export default BidView

const InfoRow = ({ title, value, children, loading }) => {
  return (
    <Stack justifyContent={'space-between'} direction={'row'}>
      {loading ? (
        <Skeleton variant="text" width={160} />
      ) : (
        <Typography
          color="textDisabled"
          sx={{ display: 'flex', justifyContent: 'space-between' }}
        >
          {title}
        </Typography>
      )}
      {loading ? (
        <Skeleton variant="text" width={140} />
      ) : (
        <>
          <Typography color="textPrimary" fontWeight={'medium'}>
            {value}
          </Typography>
          {children}
        </>
      )}
    </Stack>
  )
}

const ContentContainer = ({ title, loading, children, btnText, btnClick }) => {
  return (
    <Stack
      justifyContent={'center'}
      bgcolor={'background.lightPurple'}
      px={2}
      py={4}
      borderRadius={'5px'}
      spacing={2}
      flex={1}
    >
      <Stack direction="row" justifyContent="space-between">
        {loading ? (
          <Skeleton variant="rectangular" width={60} />
        ) : (
          <Typography variant="subtitle1" fontWeight={'bold'}>
            {title}
          </Typography>
        )}
        {btnText ? (
          loading ? (
            <Skeleton variant="rectangular" width={60} />
          ) : (
            <Button variant="outlined" onClick={btnClick}>
              {btnText}
            </Button>
          )
        ) : (
          ''
        )}
      </Stack>

      {children}
    </Stack>
  )
}

const orderStatus = {
  created: 'info',
  in_transaction: 'warning',
  completed: 'success',
}
