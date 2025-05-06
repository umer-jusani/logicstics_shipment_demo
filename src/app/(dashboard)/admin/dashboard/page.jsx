'use client'
import { DollarIcon, GavelIcon } from '@/assests'
import { cardStyles, status, valueFormatter } from '@/shared/constant/constant'
import {
  Done,
  DoubleArrow,
  EditNote,
  HourglassBottom,
  Money,
  MoneyOff,
  TrendingDown,
  TrendingUp,
} from '@mui/icons-material'
import {
  Card,
  CardContent,
  Chip,
  Grid,
  Grid2,
  Paper,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import DashedLineChart from '@/shared/components/DashedLineChat'
import PieChart from '@/shared/components/PieChart'
import CustomPieChart from '@/shared/components/PieChart'
import DoubleBarChart from '@/shared/components/DoubleBarChart'
import { DashboardCard2 } from '@/shared/components/DashboardCard'
import ApiManager from '@/shared/hoc/useApiManager'
import { useDispatch, useSelector } from 'react-redux'
import {
  setBidSelectedYearLoading,
  setRevenueSelectedYearLoading,
} from '@/store/reducer'

const data = [
  { name: 'Mon', uv: 1000 },
  { name: 'Tues', uv: 3000 },
  { name: 'Wed', uv: 2000 },
  { name: 'Thurs', uv: 2780 },
  { name: 'Fri', uv: 1890 },
  { name: 'Sat', uv: 2390 },
  { name: 'Sun', uv: 2500 },
]

const Dashboard = () => {
  const [dashboardStats, setDashboardStats] = useState(null)
  const [loading, setLoading] = useState(null)
  const [revenueGraph, setRevenueGraph] = useState(null)
  const [bidGraph, setBidGraph] = useState(null)
  const {
    revenueSelectedYear,
    revenueSelectedYearLoading,
    bidSelectedYear,
    bidSelectedYearLoading,
    user,
  } = useSelector((state) => state?.appReducer)
  const dispatch = useDispatch()

  const getRevenueGraphData = async () => {
    dispatch(setRevenueSelectedYearLoading(true))
    try {
      const { data } = await ApiManager({
        path: `/admins/platform-revenue-graph/${revenueSelectedYear}`,
      })
      setRevenueGraph(data?.response?.details)
    } catch (error) {
      console.log('🚀 ~ getRevenueGraphData ~ error:', error)
    } finally {
      dispatch(setRevenueSelectedYearLoading(false))
    }
  }
  const getBidGraphData = async () => {
    dispatch(setBidSelectedYearLoading(true))
    try {
      const { data } = await ApiManager({
        path: `/bid/dashboard/graph?year=${bidSelectedYear}`,
      })
      setBidGraph(data?.response?.details)
    } catch (error) {
    } finally {
      dispatch(setBidSelectedYearLoading(false))
    }
  }

  useEffect(() => {
    ;(async function () {
      setLoading(true)
      try {
        const { data } = await ApiManager({
          path: `/admins/dashboard/stats`,
        })

        setDashboardStats(data?.response?.details)
      } catch (error) {
        console.log('🚀 ~ error:', error)
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  useEffect(() => {
    getRevenueGraphData()
  }, [revenueSelectedYear])
  useEffect(() => {
    getBidGraphData()
  }, [bidSelectedYear])

  return (
    <Stack spacing={4}>
      <Grid2
        container
        spacing={{ xs: 2, md: 3 }}
        justifyContent={{ xs: 'center', lg: 'space-evenly' }}
      >
        {/* Cards */}
        <Grid2 size={{ xs: 12, sm: 5.5, md: 6, lg: 3.7 }}>
          <DashboardCard2
            title={'Total Revenue'}
            data={`$${dashboardStats?.revenue?.total || 0}`}
            icon={<DollarIcon color="primary" sx={{ fontSize: '50px' }} />}
          />
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 5.5, md: 6, lg: 3.7 }}>
          <DashboardCard2
            title={'From Bidder'}
            data={`$${dashboardStats?.revenue?.from_bidders || 0}`}
            icon={<MoneyOff color="primary" sx={{ fontSize: '50px' }} />}
          />
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 5.5, md: 6, lg: 3.7 }}>
          <DashboardCard2
            title={'From Tender Poster'}
            data={`$${dashboardStats?.revenue?.from_tender_poster || 0}`}
            icon={<GavelIcon color="primary" sx={{ fontSize: '50px' }} />}
          />
        </Grid2>
        {/* Pie chart */}
        <Grid2 size={{ xs: 12, sm: 11.2, md: 11.97, lg: 5.68 }}>
          <Card
            elevation={3}
            sx={{
              ...cardStyles.card,
              width: '100%',
              minHeight: '420px',
              display: 'flex',
            }}
          >
            <CustomPieChart
              loading={loading}
              data={dashboardStats?.tender_counts}
              name={'Tender'}
            />
          </Card>
        </Grid2>
        {/* Pie chart */}
        <Grid2
          size={{ xs: 12, sm: 11.2, md: 11.97, lg: 5.68 }}
          sx={{ display: 'flex' }}
        >
          <Card
            elevation={3}
            sx={{
              ...cardStyles.card,
              width: '100%',
              minHeight: '420px',
              display: 'flex',
            }}
          >
            <CustomPieChart
              loading={loading}
              data={dashboardStats?.bid_counts}
              name={'Bid'}
            />
          </Card>
        </Grid2>
        {/* Line chart */}
        <Grid2 size={{ xs: 12, sm: 11.2, md: 11.97, lg: 11.58 }}>
          <Card elevation={3} sx={cardStyles.card}>
            <DashedLineChart
              name={'Revenue'}
              data={revenueGraph}
              loading={revenueSelectedYearLoading}
              setterFunction={'revenueSelectedYear'}
              selectValue={revenueSelectedYear}
            />
          </Card>
        </Grid2>
        {/* Cards */}
        <Grid2
          size={
            user?.role == 'super_admin'
              ? { xs: 12, sm: 5.6, md: 6, lg: 2.77 }
              : { xs: 12, sm: 5.5, md: 6, lg: 3.7 }
          }
        >
          <DashboardCard2
            title={'Total Users'}
            data={
              dashboardStats?.user_counts?.total?.active +
              dashboardStats?.user_counts?.total?.inactive
            }
            // icon={<DollarIcon color="primary" sx={{ fontSize: '50px' }} />}
            chips={dashboardStats?.user_counts?.total}
          />
        </Grid2>
        <Grid2
          size={
            user?.role == 'super_admin'
              ? { xs: 12, sm: 5.6, md: 6, lg: 2.77 }
              : { xs: 12, sm: 5.5, md: 6, lg: 3.7 }
          }
        >
          <DashboardCard2
            title={'Organization'}
            data={
              dashboardStats?.user_counts?.organization?.active +
              dashboardStats?.user_counts?.organization?.inactive
            }
            // icon={<DollarIcon color="primary" sx={{ fontSize: '50px' }} />}
            chips={dashboardStats?.user_counts?.organization}
          />
        </Grid2>
        <Grid2
          size={
            user?.role == 'super_admin'
              ? { xs: 12, sm: 5.6, md: 6, lg: 2.77 }
              : { xs: 12, sm: 5.5, md: 6, lg: 3.7 }
          }
        >
          <DashboardCard2
            title={'Transporter'}
            data={
              dashboardStats?.user_counts?.transporter?.active +
              dashboardStats?.user_counts?.transporter?.inactive
            }
            // icon={<DollarIcon color="primary" sx={{ fontSize: '50px' }} />}
            chips={dashboardStats?.user_counts?.transporter}
          />
        </Grid2>
        {user?.role == 'super_admin' && (
          <Grid2
            size={
              user?.role == 'super_admin'
                ? { xs: 12, sm: 5.6, md: 6, lg: 2.77 }
                : { xs: 12, sm: 5.5, md: 6, lg: 3.7 }
            }
          >
            <DashboardCard2
              title={'Admin'}
              data={
                dashboardStats?.user_counts?.admin?.active +
                  dashboardStats?.user_counts?.admin?.inactive || 0
              }
              // icon={<DollarIcon color="primary" sx={{ fontSize: '50px' }} />}
              chips={dashboardStats?.user_counts?.admin}
            />
          </Grid2>
        )}
        {/* Bar chart */}
        <Grid2 size={{ xs: 11.8, sm: 11.2, md: 11.99, lg: 11.58 }}>
          <Card elevation={3} sx={cardStyles.card}>
            <DoubleBarChart
              data={bidGraph}
              loading={bidSelectedYearLoading}
              setterFunction={'bidSelectedYear'}
              selectValue={bidSelectedYear}
              name={'Bid'}
            />
          </Card>
        </Grid2>{' '}
      </Grid2>
    </Stack>
  )
}

export default Dashboard

// demo data for pie chart
export const desktopOS = [
  {
    label: 'Windows',
    value: 72.72,
  },
  {
    label: 'OS X',
    value: 16.38,
  },
  {
    label: 'Linux',
    value: 3.83,
  },
  {
    label: 'Chrome OS',
    value: 2.42,
  },
  {
    label: 'Other',
    value: 4.65,
  },
]
