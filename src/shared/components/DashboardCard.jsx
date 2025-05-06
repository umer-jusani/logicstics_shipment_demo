import { Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { cardStyles, status } from '../constant/constant'
import { Done, EditNote, HourglassBottom } from '@mui/icons-material'

export const DashboardCard2 = ({ title, icon, data, chips = {} }) => {
  let statuses = []

  // genete statuses
  for (let key in chips) {
    if (key === 'total') continue
    statuses.push({
      label: `${status[key]?.label} (${chips[key]})`,
      icon: status[key]?.icon && status[key]?.icon,
      color: status[key]?.color,
      size: 'small',
    })
  }
  return (
    <Card elevation={3} sx={cardStyles.card}>
      <CardContent>
        <Stack
          direction="row"
          alignItems="center"
          justifyContent={'center'}
          spacing={1}
        >
          {icon && <>{icon}</>}
          <Typography variant="subtitle1" fontWeight={600}>
            {title}
          </Typography>
        </Stack>

        <Typography
          variant="h3"
          fontWeight={600}
          sx={{ mt: 1, mb: 2, textAlign: 'center' }}
        >
          {data || 0}
        </Typography>

        <Stack
          direction="row"
          flexWrap={'wrap'}
          gap={1}
          justifyContent={'center'}
        >
          {statuses?.map((data, index) => (
            <Chip
              key={index}
              label={`${data.label}`}
              icon={data.icon && <data.icon />}
              size="small"
              sx={{ bgcolor: data.color }}
            />
          ))}
        </Stack>
      </CardContent>
    </Card>
  )
}
