"use client";
import {
  Card,
  Grid,
  Grid2,
  Stack,
  Typography,
  useMediaQuery,
} from "@mui/material";
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";

const data = [
  { name: "Mon", uv: 1000 },
  { name: "Tues", uv: 3000 },
  { name: "Wed", uv: 2000 },
  { name: "Thurs", uv: 2780 },
  { name: "Fri", uv: 1890 },
  { name: "Sat", uv: 2390 },
  { name: "Sun", uv: 2500 },
];

const Dashboard = () => {
  return (
    <Stack spacing={4}>
      <Typography variant="h4" fontWeight="bold">
        Dashboard
      </Typography>
      <Grid2 container columnSpacing={{ xs: 4, lg: 8 }} rowSpacing={4}>
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <DashboardCard title={"Earnings"} />
        </Grid2>
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <DashboardCard title={"Expenses"} />
        </Grid2>
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <DashboardCard title={"Expenses"} />
        </Grid2>
        <Grid2 size={{ xs: 12, lg: 6 }}>
          <DashboardCard title={"Expenses"} />
        </Grid2>
      </Grid2>
    </Stack>
  );
};

export default Dashboard;

const DashboardCard = ({ title }) => {
  const matches = useMediaQuery("(max-width:460px)");
  return (
    <Card sx={{ p: 2, bgcolor: "background.default" }}>
      <Typography variant="h5" fontWeight={"bold"} textAlign={"center"} mb={2}>
        {title}
      </Typography>
      <div style={{ height: "300px" }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={matches ? 15 : 30}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis
              domain={[0, 3000]}
              tickCount={4}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip />
            <Legend />
            <Bar dataKey="uv">
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill="rgba(0, 144, 243, 1)"
                  fillOpacity={entry.uv < 2000 ? 0.5 : 1}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
