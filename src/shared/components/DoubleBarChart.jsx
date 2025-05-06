import { BarChart } from '@mui/x-charts'
import { currentYear, futureYears, months } from '../constant/constant'
import { FormControl, InputLabel, MenuItem, Select, Stack } from '@mui/material'
import SelectBox from '../form-control/select-box'
import InputField from '../form-control/InputField'
import { useDispatch } from 'react-redux'
import {
  setBidSelectedYear,
  setBidSelectedYearLoading,
  setRevenueSelectedYear,
  setTenderSelectedYear,
} from '@/store/reducer'
import { useEffect, useState } from 'react'
import React from 'react'
import { Card, CardContent, Skeleton, Typography } from '@mui/material'
const xLabels = [
  'Page A',
  'Page B',
  'Page C',
  'Page D',
  'Page E',
  'Page F',
  'Page G',
]
console.log('currentYear', currentYear)

export default function DoubleBarChart({
  data,
  loading,
  selectValue,
  setterFunction,
  name,
}) {
  const [spendingData, setSpendingData] = useState([])
  const [earningData, setEarningData] = useState([])
  useEffect(() => {
    if (data) {
      const created = data?.map((item) => item.created || item?.from_poster)
      const accepted = data?.map((item) => item.accepted || item?.from_bidder)
      setSpendingData(created)
      setEarningData(accepted)
    }
  }, [data])
  return (loading ? (
    <BarChartSkeleton />
  ) : (
    <Stack>
      <Stack direction={'row'} p={2} justifyContent={'space-between'}>
        <Typography fontWeight={'bold'} variant="h6">
          {name}
        </Typography>
        <YearFilter data={selectValue} setterFunction={setterFunction} />
      </Stack>
      <BarChart
        height={350}
        series={[
          {
            data: spendingData,
            label: 'Bid Created',
            id: 'pvId',
            stack: 'total',
          },
          {
            data: earningData,
            label: 'Bid Accepted',
            id: 'uvId',
            stack: 'total',
          },
        ]}
        xAxis={[{ data: months, scaleType: 'band' }]}
      />
    </Stack>
  ))
}
export const YearFilter = ({ data, setterFunction }) => {
  const dispatch = useDispatch()
  return (
    <FormControl sx={{ minWidth: 120 }}>
      <InputLabel id="select-label">Select Year</InputLabel>
      <Select
        labelId="select-label"
        value={data || 2025}
        onChange={(e) => {
          if (setterFunction === 'tenderSelectedYear') {
            dispatch(setTenderSelectedYear(e?.target?.value))
          } else if (setterFunction === 'bidSelectedYear') {
            dispatch(setBidSelectedYear(e?.target?.value))
          } else if (setterFunction === 'revenueSelectedYear') {
            dispatch(setRevenueSelectedYear(e?.target?.value))
          }
        }}
        label={'Select Year'}
      >
        {futureYears?.map((year, index) => (
          <MenuItem key={index} value={year?.value}>
            {' '}
            {year?.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export const BarChartSkeleton = () => {
  return (
    <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3, width: '100%',bgcolor:'white' }}>
      <CardContent>
        {/* Title */}
        <Typography variant="h6" gutterBottom>
          <Skeleton width="100%" />
        </Typography>

        {/* Simulated bar chart */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            height: 350,
            gap: 8,
            width: '100%',
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              width={100}
              height={`${50 + i * 10}px`}
              sx={{ borderRadius: 1 }}
            />
          ))}
        </div>

        {/* Simulated x-axis labels */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 12,
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} width={35} height={10} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
