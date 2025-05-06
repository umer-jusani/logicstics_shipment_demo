import React from 'react'
import { PieChart } from '@mui/x-charts'
import { status, valueFormatter } from '../constant/constant'
import {
  Card,
  CardContent,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import { YearFilter } from './DoubleBarChart'
export default function CustomPieChart({
  data,
  loading,
  filter = false,
  name,
}) {
  const statuses = []
  for (let key in data) {
    if (key === 'total_count') continue
    if (key === 'total') continue
    statuses.push({
      key: key,
      label: status[key]?.label,
      value: Number(data[key]),
      color: status[key]?.color,
    })
  }
  return loading ? (
    <PieChartSkeleton />
  ) : (
    <Stack width={'100%'}>
      {/* filter */}
      <Stack direction={'row'} p={2} justifyContent={'space-between'}>
        <Typography variant="h6" fontWeight={'bold'}>
          {name}
        </Typography>
        {filter ? <YearFilter /> : <Stack></Stack>}
      </Stack>
      <PieChart
        series={[
          {
            data: statuses.length ? statuses : [{ value: 0, label: 'No Data' }], // Prevent empty data error
            highlightScope: { fade: 'global', highlight: 'item' },
            faded: {
              innerRadius: 40,
              additionalRadius: -40,
              color: 'gray',
            },

            // arcLabel: (item) => `${item.value}`,
            // Adjust the radius to create space between chart and legend
            innerRadius: 0,
            outerRadius: 150
          },
        ]}
        height={450} // Increased height to accommodate legend
        margin={{ top: 100, bottom: 0, left: 0, right: 0 }} // Add margins
        slotProps={{
          legend: {
            direction: 'row',
            position: { vertical: 'top', horizontal: 'left' },
            // padding: 20, // Increased padding
            // itemGap: 10, // Add gap between legend items
            // marginTop: 30, // Add margin top to create space from chart
          },
        }}
      />
    </Stack>
  )
}

export const PieChartSkeleton = () => {
  return (
    <Card
      sx={{
        p: 2,
        borderRadius: 3,
        bgcolor: 'white',
        boxShadow: 0,
        width: '100%',
      }}
    >
      <CardContent>
        {/* Title */}
        {/* <Typography variant="h6" gutterBottom>
          <Skeleton width="100%" />
        </Typography> */}

        {/* Pie Chart Circle Skeleton */}
        <div
          style={{ display: 'flex', justifyContent: 'center', marginTop: 16 }}
        >
          <Skeleton
            variant="circular"
            width={160}
            height={160}
            sx={{ opacity: 0.4 }}
          />
        </div>

        {/* Label placeholders under the chart */}
        <div style={{ marginTop: 24 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <Skeleton variant="circular" width={16} height={16} />
              <Skeleton width="40%" height={10} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
