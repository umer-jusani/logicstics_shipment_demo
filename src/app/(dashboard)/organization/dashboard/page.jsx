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
  setTenderSelectedYearLoading,
} from '@/store/reducer'

const Dashboard = () => {
  const {
    user,
    tenderSelectedYear,
    tenderSelectedYearLoading,
    bidSelectedYear,
    bidSelectedYearLoading,
  } = useSelector((state) => state.appReducer)

  const [dashboardStats, setDashboardStats] = useState(null)
  const [grossChart, setGrossChart] = useState(null)
  const [bidChartData, setBidChart] = useState(null)
  const dispatch = useDispatch()

  async function getGrossChart() {
    try {
      dispatch(setTenderSelectedYearLoading(true))
      const { data: grossChart } = await ApiManager({
        path: `/organization/tender-graph?year=${tenderSelectedYear}`,
      })
      setGrossChart(grossChart?.response?.details)
    } catch (error) {
      console.log('🚀 ~ getGrossChart ~ error:', error)
    } finally {
      dispatch(setTenderSelectedYearLoading(false))
    }
  }
  async function getBidChart() {
    try {
      dispatch(setBidSelectedYearLoading(true))
      const { data: bidChart } = await ApiManager({
        path: `/bid/dashboard/graph?organization_id=${user?.id}&year=${bidSelectedYear}`,
      })
      setBidChart(bidChart?.response?.details)
    } catch (error) {
      console.log('🚀 ~ bidChart ~ error:', error)
    } finally {
      dispatch(setBidSelectedYearLoading(false))
    }
  }
  useEffect(() => {
    ;(async function () {
      try {
        const { data } = await ApiManager({
          path: `/organization/${user?.id}/dashboard-stats`,
        })

        setDashboardStats(data?.response?.details)
      } catch (error) {
        console.log('🚀 ~ Dashboard ~ error:', error)
      }
    })()
  }, [])
  useEffect(() => {
    getGrossChart()
  }, [tenderSelectedYear])
  useEffect(() => {
    getBidChart()
  }, [bidSelectedYear])
  return (
    <Stack spacing={4}>
      <Grid2
        container
        spacing={{ xs: 2, md: 3 }}
        justifyContent={{ xs: 'center', lg: 'space-evenly' }}
      >
        {/* Cards */}
        <Grid2 size={{ xs: 12, sm: 5.5, md: 4, lg: 3.5 }}>
          <DashboardCard2
            data={`$${dashboardStats?.total_earned || 0}`}
            title={'Gross Income'}
            icon={<DollarIcon color="primary" sx={{ fontSize: '50px' }} />}
          />
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 5.5, md: 4, lg: 3.5 }}>
          <DashboardCard2
            data={`$${dashboardStats?.total_spending || 0}`}
            title={'Gross Spending'}
            icon={<MoneyOff color="primary" sx={{ fontSize: '50px' }} />}
          />
        </Grid2>
        <Grid2 size={{ xs: 12, sm: 5.5, md: 4, lg: 3.5 }}>
          <DashboardCard2
            data={`${dashboardStats?.bids?.total || 0}`}
            chips={dashboardStats?.bids}
            title={'Total Bids'}
            icon={<GavelIcon color="primary" sx={{ fontSize: '50px' }} />}
          />
        </Grid2>
        {/* Line chart */}
        <Grid2 size={{ xs: 12, sm: 11.2, md: 11.85, lg: 5.6 }}>
          <Card elevation={3} sx={cardStyles.card}>
            <DashedLineChart
              data={grossChart}
              setterFunction={'tenderSelectedYear'}
              selectValue={tenderSelectedYear}
              loading={tenderSelectedYearLoading}
              name={'Gross Income'}
            />
          </Card>
        </Grid2>
        {/* Pie chart */}
        <Grid2
          size={{ xs: 12, sm: 11.2, md: 11.85, lg: 5.6 }}
          sx={{ display: 'flex' }}
          alignItems={'center'}
          justifyItems={'center'}
        >
          <Card
            elevation={3}
            sx={{
              ...cardStyles.card,
              width: '100%',
              height: '420px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <CustomPieChart
              data={dashboardStats?.tenders || {}}
              name={'Tender'}
            />
          </Card>
        </Grid2>

        {/* Bar chart */}
        <Grid2 size={{ xs: 12, sm: 11.25 }}>
          <Card elevation={3} sx={cardStyles.card}>
            <DoubleBarChart
              loading={bidSelectedYearLoading}
              selectValue={bidSelectedYear}
              setterFunction={'bidSelectedYear'}
              data={bidChartData}
              name={'Bid'}
            />
          </Card>
        </Grid2>
      </Grid2>
    </Stack>
  )
}

export default Dashboard
