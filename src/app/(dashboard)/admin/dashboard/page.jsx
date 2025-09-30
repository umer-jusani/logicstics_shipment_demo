'use client'
import UIDatePicker from '@/shared/form-control/DatePicker'
import ApiManager from '@/shared/hoc/useApiManager'
import {
  ShoppingCart as OrdersIcon,
  LocalShipping as ShipmentIcon,
  CurrencyRupee as PKRIcon,
  TrendingUp as ProfitIcon,
} from '@mui/icons-material';

import { Box, Card, CardContent, Grid, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const DashboardCard = ({
  title,
  value,
  icon,
  color,
  subtitle,
  isLoading,
  isCurrency = false,
  dateRange,
}) => {
  const formatValue = (val) => {
    if (isLoading) return '...'
    if (isCurrency) {
      return `${val?.toLocaleString() || '0'}`
    }
    return val?.toLocaleString() || '0'
  }

  return (
    <Card
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
        border: `1px solid ${color}20`,
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 8px 25px ${color}25`,
          transition: 'all 0.3s ease-in-out',
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Stack spacing={2}>
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
          >
            <Box
              sx={{
                p: 1.5,
                borderRadius: 2,
                backgroundColor: `${color}20`,
                color: color,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {icon}
            </Box>
          </Box>

          <Box>
            <Typography
              variant="h3"
              fontWeight="bold"
              color="text.primary"
              sx={{ mb: 0.5 }}
            >
              {formatValue(value)}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 'medium' }}
            >
              {title}
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState({
    totalShipments: 0,
    totalOrders: 0,
    totalOrderAmount: 0,
    totalShipmentAmount: 0,
    grossProfit: 0,
    loading: true,
  })

  const [dateRange, setDateRange] = useState({
    fromDate: '',
    toDate: '',
  })

  console.log(dashboardData, 'dashboardData')

  const fetchDashboardData = async () => {
    try {
      setDashboardData((prev) => ({ ...prev, loading: true }))

      // Fetch dashboard data with date filter
      const { data } = await ApiManager({
        path: 'dashboard/stats',
        method: 'get',
        params: {
          start_date: dateRange.fromDate,
          end_date: dateRange.toDate,
        },
      })

      const orderAmount = data?.orders_price || 0
      const shipmentAmount = data?.shipments_price || 0

      setDashboardData({
        totalShipments: data?.shipments_count || 0,
        totalOrders: data?.orders_count || 0,
        totalOrderAmount: orderAmount,
        totalShipmentAmount: shipmentAmount,
        grossProfit: data?.gross_profit,
        loading: false,
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setDashboardData((prev) => ({ ...prev, loading: false }))
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [dateRange])

  const handleDateChange = (field, value) => {
    const newDateRange = {
      ...dateRange,
      [field]: value,
    }
    setDateRange(newDateRange)
  }

  // Create chart data
  const chartData = [
    {
      name: 'Orders Price',
      value: parseFloat(dashboardData.totalOrderAmount) || 0,
      color: '#fb6f92',
    },
    {
      name: 'Shipments Price',
      value: parseFloat(dashboardData.totalShipmentAmount) || 0,
      color: '#fb6f92',
    },
    {
      name: 'Gross Profit',
      value: parseFloat(dashboardData.grossProfit) || 0,
      color: '#fb6f92',
    },
  ]

  return (
    <Box sx={{ p: 2 }}>
      {/* Global Date Filter */}
      <Grid container spacing={2} mb={4} alignItems="center">
        <Grid item xs={12} sm={4}>
          <UIDatePicker
            label="From Date"
            disablePast={false}
            onChange={(value) => handleDateChange('fromDate', value)}
            // maxDate={dateRange.toDate}
            control={null}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <UIDatePicker
            label="To Date"
            disablePast={false}
            onChange={(value) => handleDateChange('toDate', value)}
            // minDate={dateRange.fromDate}
            control={null}
          />
        </Grid>
      </Grid>

      {/* Dashboard Cards */}
      <Grid container spacing={3}>
        {/* Total Shipments Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Shipments"
            value={dashboardData.totalShipments}
            icon={<ShipmentIcon sx={{ fontSize: 28 }} />} // 🚚 Shipments
            color="#1976d2" // Blue (movement, logistics)
            subtitle="Active"
            isLoading={dashboardData.loading}
            dateRange={dateRange}
          />
        </Grid>

        {/* Total Orders Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Orders"
            value={dashboardData.totalOrders}
            icon={<OrdersIcon sx={{ fontSize: 28 }} />} // 🛒 Orders
            color="#6a1b9a" // Purple (transactions, retail)
            subtitle="All Time"
            isLoading={dashboardData.loading}
            dateRange={dateRange}
          />
        </Grid>

        {/* Total Amount of Orders Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Order Amount"
            value={dashboardData.totalOrderAmount}
            icon={<span style={{ fontSize: 28 }}>₨</span>}
            color="#2e7d32" // Green (income, growth)
            subtitle="Revenue"
            isLoading={dashboardData.loading}
            isCurrency={true}
            dateRange={dateRange}
          />
        </Grid>

        {/* Total Amount of Shipments Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Shipment Amount"
            value={dashboardData.totalShipmentAmount}
            icon={<span style={{ fontSize: 28 }}>₨</span>}
            color="#ef6c00" // Orange (cost, caution)
            subtitle="Cost"
            isLoading={dashboardData.loading}
            isCurrency={true}
            dateRange={dateRange}
          />
        </Grid>

        {/* Gross Profit Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Gross Profit"
            value={dashboardData.grossProfit}
            icon={<ProfitIcon sx={{ fontSize: 28 }} />} // 📈 Profit trend
            color="#388e3c" // Bright green (success, profit)
            subtitle="Net Profit"
            isLoading={dashboardData.loading}
            isCurrency={true}
            dateRange={dateRange}
          />
        </Grid>
      </Grid>

      {/* Chart Section */}
      <Box sx={{ mt: 5 }}>
        <Typography variant="h4" fontWeight="bold" sx={{ mb: 3 }}>
          Dashboard Stats Chart
        </Typography>
        <Box sx={{ width: '100%', height: 400 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 12 }}
                angle={-45}
                textAnchor="end"
                height={80}
              />
              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => value.toLocaleString()}
              />
              <Tooltip
                formatter={(value, name) => [
                  `Rs ${value.toLocaleString()}`,
                  name,
                ]}
                labelStyle={{ color: '#333' }}
                contentStyle={{
                  backgroundColor: '#fff',
                  color: '#fff',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}
              />
              <Bar dataKey="value" fill="#fb6f92" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Box>
  )
}

export default DashboardPage
