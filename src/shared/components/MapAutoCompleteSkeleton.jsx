import React from "react";
import { Box, Skeleton } from "@mui/material";

const MapAutoCompleteSkeleton = ({ height = "400px" }) => {
  return (
    <Box sx={{ position: "relative" }}>
      <Skeleton
        variant="rectangular"
        height={56}
        sx={{ borderRadius: 1, mb: 2 }}
      />
      <Skeleton
        variant="rectangular"
        width="100%"
        height={height}
        sx={{ borderRadius: 1 }}
      />
    </Box>
  );
};

export default MapAutoCompleteSkeleton;