'use client'
import React, { useState, useEffect } from 'react'
import {
  Box,
  Card,
  CardContent,
  Grid,
  Typography,
  Stack,
  CircularProgress,
  Chip,
  Paper,
  Menu,
  IconButton,
  Divider,
} from '@mui/material'
import {
  LocalShipping as ShipmentIcon,
  ShoppingCart as OrdersIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  FilterList as FilterIcon,
  BarChart as BarChartIcon,
  ShowChart as LineChartIcon,
} from '@mui/icons-material'
import ApiManager from '@/shared/hoc/useApiManager'
import UIDatePicker from '@/shared/form-control/DatePicker'
import SelectBox from '@/shared/form-control/select-box'
import dayjs from 'dayjs'
import {
  LineChart,
  Line,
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
  onDateFilterChange,
  cardId,
}) => {
  const [anchorEl, setAnchorEl] = useState(null)
  const [dateRange, setDateRange] = useState({
    fromDate: dayjs().subtract(30, 'day'),
    toDate: dayjs(),
  })

  const open = Boolean(anchorEl)

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleCustomDateChange = (field, value) => {
    const newDateRange = {
      ...dateRange,
      [field]: value,
    }
    setDateRange(newDateRange)
    onDateFilterChange(cardId, newDateRange)
  }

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

            {/* Filter Icon Button */}
            <IconButton
              onClick={handleFilterClick}
              sx={{
                color: color,
                '&:hover': {
                  backgroundColor: `${color}15`,
                },
              }}
              size="small"
            >
              <FilterIcon />
            </IconButton>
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
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{
                display: 'block',
                mt: 0.5,
                fontStyle: 'italic',
              }}
            >
              {dateRange.fromDate.format('MMM DD')} -{' '}
              {dateRange.toDate.format('MMM DD')}
            </Typography>
          </Box>
        </Stack>
      </CardContent>

      {/* Date Filter Menu */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            minWidth: 280,
            p: 2,
          },
        }}
      >
        <Typography
          variant="h6"
          fontWeight="bold"
          sx={{ mb: 2, textAlign: 'center' }}
        >
          Date Filter
        </Typography>

        {/* Date Range Selection */}
        <Stack spacing={2}>
          <UIDatePicker
            label="From Date"
            value={dateRange.fromDate}
            onChange={(value) => handleCustomDateChange('fromDate', value)}
            maxDate={dateRange.toDate}
            control={null}
          />
          <UIDatePicker
            label="To Date"
            value={dateRange.toDate}
            onChange={(value) => handleCustomDateChange('toDate', value)}
            minDate={dateRange.fromDate}
            control={null}
          />
        </Stack>

        <Divider sx={{ my: 2 }} />

        {/* Selected Range Display */}
        <Box
          sx={{
            p: 1.5,
            backgroundColor: 'primary.main',
            color: 'white',
            borderRadius: 1,
            textAlign: 'center',
          }}
        >
          <Typography variant="caption" fontWeight="medium">
            {dateRange.toDate.diff(dateRange.fromDate, 'day') + 1} days selected
          </Typography>
        </Box>
      </Menu>
    </Card>
  )
}

const DashboardPage = () => {
  const [dashboardData, setDashboardData] = useState({
    totalShipments: 0,
    totalOrders: 0,
    totalOrderAmount: 0,
    totalShipmentAmount: 0,
    loading: true,
  })

  // Static data for charts (replace with API data later)
  const revenueData = [
    { month: 'Jan', revenue: 45000, profit: 12000, orders: 45 },
    { month: 'Feb', revenue: 52000, profit: 15000, orders: 52 },
    { month: 'Mar', revenue: 48000, profit: 13000, orders: 48 },
    { month: 'Apr', revenue: 61000, profit: 18000, orders: 61 },
    { month: 'May', revenue: 55000, profit: 16000, orders: 55 },
    { month: 'Jun', revenue: 67000, profit: 20000, orders: 67 },
    { month: 'Jul', revenue: 59000, profit: 17000, orders: 59 },
    { month: 'Aug', revenue: 72000, profit: 22000, orders: 72 },
    { month: 'Sep', revenue: 68000, profit: 21000, orders: 68 },
    { month: 'Oct', revenue: 75000, profit: 23000, orders: 75 },
    { month: 'Nov', revenue: 82000, profit: 25000, orders: 82 },
    { month: 'Dec', revenue: 90000, profit: 28000, orders: 90 },
  ]

  const profitData = [
    { category: 'Q1', profit: 40000, target: 35000 },
    { category: 'Q2', profit: 55000, target: 50000 },
    { category: 'Q3', profit: 64000, target: 60000 },
    { category: 'Q4', profit: 83000, target: 75000 },
  ]

  const [cardDateRanges, setCardDateRanges] = useState({
    shipments: { fromDate: dayjs().subtract(30, 'day'), toDate: dayjs() },
    orders: { fromDate: dayjs().subtract(30, 'day'), toDate: dayjs() },
    orderAmount: { fromDate: dayjs().subtract(30, 'day'), toDate: dayjs() },
    shipmentAmount: { fromDate: dayjs().subtract(30, 'day'), toDate: dayjs() },
  })

  const [selectedYear, setSelectedYear] = useState('2025')

  const fetchDashboardData = async () => {
    try {
      setDashboardData((prev) => ({ ...prev, loading: true }))

      // Fetch shipments data with date filter
      const shipmentsResponse = await ApiManager({
        path: 'shipments',
        method: 'get',
        params: {
          limit: 1000,
          from_date: cardDateRanges.shipments.fromDate.format('YYYY-MM-DD'),
          to_date: cardDateRanges.shipments.toDate.format('YYYY-MM-DD'),
        },
      })

      // Fetch orders data with date filter
      const ordersResponse = await ApiManager({
        path: 'orders',
        method: 'get',
        params: {
          limit: 1000,
          from_date: cardDateRanges.orders.fromDate.format('YYYY-MM-DD'),
          to_date: cardDateRanges.orders.toDate.format('YYYY-MM-DD'),
        },
      })

      // Calculate total amounts from the data
      const totalOrderAmount =
        ordersResponse?.data?.data?.reduce((sum, order) => {
          return sum + (parseFloat(order.total_price) || 0)
        }, 0) || 0

      const totalShipmentAmount =
        shipmentsResponse?.data?.data?.reduce((sum, shipment) => {
          return sum + (parseFloat(shipment.total_price_variant) || 0)
        }, 0) || 0

      setDashboardData({
        totalShipments: shipmentsResponse?.data?.total || 0,
        totalOrders: ordersResponse?.data?.total || 0,
        totalOrderAmount: totalOrderAmount,
        totalShipmentAmount: totalShipmentAmount,
        loading: false,
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setDashboardData((prev) => ({ ...prev, loading: false }))
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [cardDateRanges])

  const handleDateFilterChange = (cardId, newDateRange) => {
    setCardDateRanges((prev) => ({
      ...prev,
      [cardId]: newDateRange,
    }))
  }

  return (
    <Box sx={{ p: 2 }}>
      {/* Dashboard Cards */}
      <Grid container spacing={3}>
        {/* Total Shipments Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Shipments"
            value={dashboardData.totalShipments}
            icon={<ShipmentIcon sx={{ fontSize: 28 }} />}
            color="#1976d2"
            subtitle="Active"
            isLoading={dashboardData.loading}
            cardId="shipments"
            onDateFilterChange={handleDateFilterChange}
          />
        </Grid>

        {/* Total Orders Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Orders"
            value={dashboardData.totalOrders}
            icon={<OrdersIcon sx={{ fontSize: 28 }} />}
            color="#2e7d32"
            subtitle="All Time"
            isLoading={dashboardData.loading}
            cardId="orders"
            onDateFilterChange={handleDateFilterChange}
          />
        </Grid>

        {/* Total Amount of Orders Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Order Amount"
            value={dashboardData.totalOrderAmount}
            icon={<TrendingUpIcon sx={{ fontSize: 28 }} />}
            color="#ff9800"
            subtitle="Revenue"
            isLoading={dashboardData.loading}
            isCurrency={true}
            cardId="orderAmount"
            onDateFilterChange={handleDateFilterChange}
          />
        </Grid>

        {/* Total Amount of Shipments Card */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Shipment Amount"
            value={dashboardData.totalShipmentAmount}
            icon={<TrendingDownIcon sx={{ fontSize: 28 }} />}
            color="#f44336"
            subtitle="Cost"
            isLoading={dashboardData.loading}
            isCurrency={true}
            cardId="shipmentAmount"
            onDateFilterChange={handleDateFilterChange}
          />
        </Grid>
      </Grid>

      {/* Revenue Analytics Module */}
      <Stack mt={8}>
        <Stack spacing={3}>
          {/* Header */}
          <Stack
            direction="row"
            alignItems="center"
            justifyContent="space-between"
          >
            <Stack direction="row" alignItems="center" spacing={2}>
              <BarChartIcon color="primary" sx={{ fontSize: 28 }} />
              <Typography variant="h5" fontWeight="bold" color="text.primary">
                Revenue Analytics
              </Typography>
            </Stack>
            <Chip
              icon={<FilterIcon />}
              label="Filter Analytics"
              onClick={() => {}} // TODO: Add analytics filter
              color="primary"
              variant="outlined"
              clickable
              sx={{ cursor: 'pointer' }}
            />
          </Stack>

          {/* Revenue Charts Row */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card sx={{ p: 3, backgroundColor: 'white', minHeight: '400px' }}>
                <Stack spacing={3}>
                  <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Stack direction="row" alignItems="center" spacing={1}>
                      <LineChartIcon color="primary" />
                      <Typography variant="h6" fontWeight="bold">
                        Yearly Revenue
                      </Typography>
                    </Stack>
                    <SelectBox
                      initValue="2025"
                      items={[
                        { value: "2025", label: "2025" },
                        { value: "2024", label: "2024" },
                        { value: "2023", label: "2023" }
                      ]}
                      handleChange={(e) => setSelectedYear(e.target.value)}
                      minWidth="120px"
                      sx={{ backgroundColor: 'white' }}
                    />
                  </Stack>
                  <Box
                    sx={{
                      height: '300px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {dashboardData.loading ? (
                      <CircularProgress size={40} />
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={revenueData}
                          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                        >
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#f0f0f0"
                          />
                          <XAxis
                            dataKey="month"
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tick={{ fontSize: 12 }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(value) =>
                              `$${(value / 1000).toFixed(0)}k`
                            }
                          />
                          <Tooltip
                            formatter={(value) => [
                              `$${value.toLocaleString()}`,
                              'Revenue',
                            ]}
                            labelStyle={{ color: '#333' }}
                          />
                          <Line
                            type="monotone"
                            dataKey="revenue"
                            stroke="#1976d2"
                            strokeWidth={3}
                            dot={{ fill: '#1976d2', strokeWidth: 2, r: 4 }}
                            activeDot={{
                              r: 6,
                              stroke: '#1976d2',
                              strokeWidth: 2,
                              fill: '#fff',
                            }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    )}
                  </Box>
                  {/* Debug Info */}
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    textAlign="center"
                  >
                    Data points: {revenueData.length} | Selected Year:{' '}
                    {selectedYear}
                  </Typography>
                </Stack>
              </Card>
            </Grid>
          </Grid>
        </Stack>
      </Stack>
    </Box>
  )
}

export default DashboardPage
