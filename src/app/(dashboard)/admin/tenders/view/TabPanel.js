import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import UIButton from "@/shared/pure-components/button/button";
import { DescriptionIcon, HistoryIcon } from "@/assests";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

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
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs({ children, shouldShowBidHistory }) {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Box>
        <Tabs
          sx={{
            mx: "auto",
            width: "fit-content",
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
                variant={value === 0 ? "contained" : "outlined"}
              >
                Description
              </UIButton>
            }
            {...a11yProps(0)}
          />
          {shouldShowBidHistory && <Tab
            label={
              <UIButton
                startIcon={<HistoryIcon />}
                variant={value === 1 ? "contained" : "outlined"}
              >
                Bid History
              </UIButton>
            }
            {...a11yProps(1)}
          />}
        </Tabs>
      </Box>

      <CustomTabPanel value={value} index={0}>
        {children[0]}
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        {children[1]}
      </CustomTabPanel>
    </Box>
  );
}
