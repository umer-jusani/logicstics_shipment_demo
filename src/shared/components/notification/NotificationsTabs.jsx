import * as React from 'react'
import PropTypes from 'prop-types'
import Tabs from '@mui/material/Tabs'
import Tab from '@mui/material/Tab'
import Box from '@mui/material/Box'
import UIButton from '@/shared/pure-components/button/button'
import { DescriptionIcon, HistoryIcon } from '@/assests'

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 2 }}>{children}</Box>}
    </div>
  )
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  }
}

export default function NotificationsTabs({ all, read, unread }) {
  const [value, setValue] = React.useState(0)

  const handleChange = (event, newValue) => {
    setValue(newValue)
  }

  return (
    <Box>
      {/* <Box>
        <Tabs
          sx={{
            width: 'fit-content',
          }}
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
          indicatorColor=""
        >
          <Tab
            label={
              <UIButton
                startIcon={<DescriptionIcon />}
                variant={value === 0 ? 'contained' : 'outlined'}
              >
                All
              </UIButton>
            }
            {...a11yProps(0)}
          />
          <Tab
            label={
              <UIButton
                startIcon={<HistoryIcon />}
                variant={value === 1 ? 'contained' : 'outlined'}
              >
                Read
              </UIButton>
            }
            {...a11yProps(1)}
          />
          <Tab
            label={
              <UIButton
                startIcon={<HistoryIcon />}
                variant={value === 2 ? 'contained' : 'outlined'}
              >
                Unread
              </UIButton>
            }
            {...a11yProps(2)}
          />
        </Tabs>
      </Box> */}

      <CustomTabPanel value={value} index={0}>
        {all}
      </CustomTabPanel>
      {/* <CustomTabPanel value={value} index={1}>
        {read}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        {unread}
      </CustomTabPanel> */}
    </Box>
  )
}

NotificationsTabs.propTypes = {
  all: PropTypes.node,
  read: PropTypes.node,
  unread: PropTypes.node,
}
