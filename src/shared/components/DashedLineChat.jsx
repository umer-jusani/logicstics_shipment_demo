import {
  LineChart,
  lineElementClasses,
  markElementClasses,
} from '@mui/x-charts'
import { months } from '../constant/constant'
import { Card, CardContent, Skeleton, Stack, Typography } from '@mui/material'
import { YearFilter } from './DoubleBarChart'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

const uData = [
  4000, 3000, 2000, 2780, 9890, 2390, 3490, 4000, 3000, 2000, 2230, 1890,
]
const pData = [
  2400, 1398, 9800, 6908, 1000, 3800, 4300, 2000, 5000, 3000, 6890, 1000,
]

export default function DashedLineChart({
  data,
  value,
  setterFunction,
  selectValue,
  loading,
  name,
}) {
  const [spendingData, setSpendingData] = useState([])
  const [earningData, setEarningData] = useState([])
  const { tenderSelectedYear } = useSelector((state) => state.appReducer)
  useEffect(() => {
    if (data) {
      const spending = data.map(
        (item) => item.spending ?? item?.from_poster ?? 0
      )
      const earning = data.map((item) => item.earning ?? item?.from_bidder ?? 0)
      setSpendingData(spending)
      setEarningData(earning)
    }
  }, [data])
  return (
    <Stack width={'100%'}>
      {/* filter */}
      <Stack direction={'row'} p={2} justifyContent={'space-between'}>
        <Typography fontWeight={'bold'} variant="h6">
          {name}
        </Typography>
        <YearFilter data={selectValue} setterFunction={setterFunction} />
      </Stack>
      {!loading ? (
        <LineChart
          //   width={500}
          height={350}
          series={[
            {
              data: spendingData,
              label:
                data && (data[0]?.spending || data[0]?.spending == 0)
                  ? 'Spending'
                  : 'Earning From Poster',
              id: 'pvId',
            },
            {
              data: earningData,
              label:
                data && (data[0]?.spending || data[0]?.spending == 0)
                  ? 'Earning'
                  : 'Earning Form Bidder',
              id: 'uvId',
            },
          ]}
          xAxis={[{ scaleType: 'point', data: months }]}
          sx={{
            [`.${lineElementClasses.root}, .${markElementClasses.root}`]: {
              strokeWidth: 1,
            },
            '.MuiLineElement-series-pvId': {
              strokeDasharray: '5 5',
            },
            '.MuiLineElement-series-uvId': {
              strokeDasharray: '3 4 5 2',
            },
            [`.${markElementClasses.root}:not(.${markElementClasses.highlighted})`]:
              {
                fill: '#fff',
              },
            [`& .${markElementClasses.highlighted}`]: {
              stroke: 'none',
            },
          }}
        />
      ) : (
        <DashedLineChartSkeleton />
      )}
    </Stack>
  )
}

// const LineChartSkeleton = () => {
//   return (
//     <Stack width="100%" height={350}>
//     <Skeleton
//       variant="rectangular"
//       width="100%"
//       height="100%"
//       animation="wave"
//       sx={{
//         bgcolor: 'grey.200',
//         borderRadius: 1
//       }}
//     />
//   </Stack>
//   )
// }

export const DashedLineChartSkeleton = () => {
  return (
    <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3, width: '100%' }}>
      <CardContent>
        {/* Title Skeleton */}
        <Typography variant="h6" gutterBottom>
          <Skeleton width="40%" />
        </Typography>

        {/* Main Chart Area Skeleton */}
        <div style={{ position: 'relative', height: 200, marginTop: 16 }}>
          {/* Simulated dashed lines (horizontal lines like grid) */}
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton
              key={i}
              variant="rectangular"
              width="100%"
              height={2}
              sx={{
                position: 'absolute',
                top: `${(i + 1) * 20 + i * 20}px`,
                backgroundColor: '#ccc',
                opacity: 0.5,
              }}
            />
          ))}

          {/* Simulated dashed chart line */}
          <svg
            width="100%"
            height="200"
            style={{ position: 'absolute', top: 0 }}
          >
            <polyline
              points="0,160 40,120 80,130 120,100 160,110 200,80 240,100 280,70"
              fill="none"
              stroke="#bbb"
              strokeWidth="2"
              strokeDasharray="5,5"
            />
          </svg>
        </div>

        {/* X-axis label placeholders */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: 16,
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} width={30} height={10} />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
