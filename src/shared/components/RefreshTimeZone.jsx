"use client";
import {
  Tooltip,
  IconButton,
  CircularProgress,
  Stack,
  Typography,
  Chip,
} from "@mui/material";
import React, { useState } from "react";
import ApiManager from "../hoc/useApiManager";
import { CachedOutlined } from "@mui/icons-material";
import { useToast } from "../context/ToastContext";
export default function RefreshTimeZone() {
  const [loading, setLoading] = useState(false);
  const time_zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const { showToast } = useToast();
  return (
    <Stack direction="row" spacing={1} alignItems="center">
      <Chip label={time_zone} variant="outlined" size="small" color="primary" />
      <Tooltip title="Refresh Timezone" arrow placement="top">
        <IconButton
          size="small"
          onClick={async () => {
            setLoading(true);
            try {
              const { data } = await ApiManager({
                method: "patch",
                path: "/users/update/timezone",
                params: {
                  time_zone,
                },
              });
              showToast(
                data.message || "Timezone updated successfully",
                "success"
              );
            } catch (error) {
              console.log("error", error);
              showToast(
                error.response.data.message ||
                  error.message ||
                  "Something went wrong",
                "error"
              );
            } finally {
              setLoading(false);
            }
          }}
        >
          {loading ? (
            <CircularProgress size={20} />
          ) : (
            <CachedOutlined fontSize="small" />
          )}
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
