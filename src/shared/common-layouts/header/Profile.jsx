"use client";

import { ProfileMenus } from "@/shared/constant/constant";
import ThreeDotDropdown from "@/shared/pure-components/three-dot-dropdown/ThreeDotDropdown";
import {
  Avatar,
  Box,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { useSelector } from "react-redux";
const Profile = ({ dropdown }) => {
  const [anchorEl2, setAnchorEl2] = useState(null);

  const handleClick2 = (event) => {
    setAnchorEl2(event.currentTarget);
  };
  const { user } = useSelector((state) => state.appReducer);

  return (
    <Box sx={{ backgroundColor: "background.body" }}>
      <IconButton
        size="large"
        aria-label="show notifications"
        color="inherit"
        aria-controls="msgs-menu"
        aria-haspopup="true"
        onClick={handleClick2}
        sx={{
          "&:hover": {
            backgroundColor: "transparent",
          },
        }}
      >
        <Avatar
          alt={user?.first_name}
          src={user.profile_image?.url}
          sx={{
            width: 35,
            height: 35,
          }}
        />
        <Stack marginLeft={1} textAlign={"left"}>
          <Stack direction={"row"} alignItems={"center"} gap={1}>
            <Typography
              variant="body2"
              color="text.primary"
              fontWeight={"bold"}
            >
              {user?.first_name} {user?.last_name}
            </Typography>
            <Chip
              label={
                user?.role?.slice(0, 1).toUpperCase() +
                user?.role?.slice(1).replace("_", " ")
              }
              variant="outlined"
              size="small"
              color="primary"
              sx={{ fontSize: 11, padding: 0 }}
            />
          </Stack>
          <Typography variant="caption" color="text.disabled">
            {user?.email}
          </Typography>
        </Stack>
      </IconButton>
      {dropdown && (
        <ThreeDotDropdown
          setAnchorEl={setAnchorEl2}
          anchorEl={anchorEl2}
          dropdownList={(user?.role == "admin" || user?.role == "super_admin") ? ProfileMenus?.filter(item => item.label !== "Manage Bank Account") : ProfileMenus}
        />
      )}
    </Box>
  );
};

export default Profile;
