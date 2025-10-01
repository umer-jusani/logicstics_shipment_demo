'use client'
import UIDatePicker from '@/shared/form-control/DatePicker'
import ApiManager from '@/shared/hoc/useApiManager'
import {
  ShoppingCart as OrdersIcon,
  LocalShipping as ShipmentIcon,
  CurrencyRupee as PKRIcon,
  TrendingUp as ProfitIcon,
} from '@mui/icons-material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import InventoryIcon from '@mui/icons-material/Inventory2';
import CostIcon from '@mui/icons-material/ProductionQuantityLimits';
import InsightsIcon from '@mui/icons-material/Insights';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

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
  Cell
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
    totalProducts: 0,
    totalProductSelling: 0,
    totalProductCost: 0,
    totalShipmentCharges: 0,
    grossProfit: 0,
    netProfit: 0,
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

      const orderProductSelling = data?.total_selling_price || 0
      const orderProductCost = data?.total_cost_price || 0

      setDashboardData({
        totalShipments: data?.total_shipments || 0,
        totalOrders: data?.total_orders || 0,
        totalProducts: data?.total_products || 0,
        totalProductSelling: orderProductSelling,
        totalProductCost: orderProductCost,
        totalShipmentCharges: data?.total_shipment_charges || 0,
        grossProfit: data?.gross_profit,
        netProfit: data?.net_profit,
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
      name: 'Product Selling Price',
      value: parseFloat(dashboardData.totalProductSelling) || 0,
      color: '#4A90E2', // Soft blue (revenue/sales)
    },
    {
      name: 'Product Selling Cost',
      value: parseFloat(dashboardData.totalProductCost) || 0,
      color: '#FF6B6B', // Light red (expense/cost)
    },
    {
      name: 'Gross Profit',
      value: parseFloat(dashboardData.grossProfit) || 0,
      color: '#2ECC71', // Green (profit/positive outcome)
    },
    {
      name: 'Net Profit',
      value: parseFloat(dashboardData.netProfit) || 0,
      color: '#9B59B6', // Purple (final performance)
    },
  ];  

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
            icon={<ShipmentIcon sx={{ fontSize: 28 }} />} // 🚚
            color="#4A90E2" // Blue (neutral/logistics)
            subtitle="Active"
            isLoading={dashboardData.loading}
            dateRange={dateRange}
          />
        </Grid>

        {/* ✅ Total Orders */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Orders"
            value={dashboardData.totalOrders}
            icon={<OrdersIcon sx={{ fontSize: 28 }} />} // 🛒
            color="#4A90E2"
            subtitle="All Time"
            isLoading={dashboardData.loading}
            dateRange={dateRange}
          />
        </Grid>

        {/* ✅ Total Products */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Products"
            value={dashboardData.totalProducts}
            icon={<InventoryIcon sx={{ fontSize: 28 }} />} // 🏷 Products icon
            color="#4A90E2"
            subtitle="All Time"
            isLoading={dashboardData.loading}
            dateRange={dateRange}
          />
        </Grid>

        {/* ✅ Total Product Selling (Revenue) */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Product Selling"
            value={dashboardData.totalProductSelling}
            icon={<ProfitIcon sx={{ fontSize: 28 }} />} // 💰
            color="#4A90E2" // Same as chart
            subtitle="Revenue"
            isLoading={dashboardData.loading}
            isCurrency={true}
            dateRange={dateRange}
          />
        </Grid>

        {/* ✅ Total Product Cost */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Product Cost"
            value={dashboardData.totalProductCost}
            icon={<CostIcon sx={{ fontSize: 28 }} />} // 🏷 or 📦
            color="#FF6B6B" // Same as chart
            subtitle="Cost"
            isLoading={dashboardData.loading}
            isCurrency={true}
            dateRange={dateRange}
          />
        </Grid>

        {/* ✅ Total Shipment Charges */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Total Shipment Charges"
            value={dashboardData.totalShipmentCharges}
            icon={<LocalShippingIcon sx={{ fontSize: 28 }} />} // 🚚
            color="#FF6B6B"
            subtitle="Shipment Cost"
            isLoading={dashboardData.loading}
            isCurrency={true}
            dateRange={dateRange}
          />
        </Grid>

        {/* ✅ Gross Profit */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Gross Profit"
            value={dashboardData.grossProfit}
            icon={<InsightsIcon sx={{ fontSize: 28 }} />} // 📈
            color="#2ECC71" // Same green as chart
            subtitle="BeforeExpenses"
            isLoading={dashboardData.loading}
            isCurrency={true}
            dateRange={dateRange}
          />
        </Grid>

        {/* ✅ Net Profit */}
        <Grid item xs={12} sm={6} md={3}>
          <DashboardCard
            title="Net Profit"
            value={dashboardData.netProfit}
            icon={<TrendingUpIcon sx={{ fontSize: 28 }} />} // 📊
            color="#9B59B6" // Same purple as chart
            subtitle="After Expenses"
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
              <Bar dataKey="value">
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </Box>
    </Box>
  )
}

export default DashboardPage
