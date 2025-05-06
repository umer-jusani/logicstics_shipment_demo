"use client"
import UiButton from "@/shared/components/UiButton";
import { getProfileCompletePercentage } from "@/shared/constant/constant";
import { Box, LinearProgress, Stack, Typography } from "@mui/material";
import React from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

const ProfileProgress = ({ value, height, isCompleteProfileBtn }) => {
  const { user } = useSelector((state) => state.appReducer) || {};
  const router = useRouter();

  const handleCompleteProfile = () => {
    const { connect_account_status, payment_method_status } = user || {};

    if (connect_account_status === "not_connected") {
      router.push("/organization/connectStripeAccount");
      return;
    }

    if (payment_method_status === "not_provided") {
      router.push("/organization/manage-bank-account");
    }
  };

  const profilePercentage = getProfileCompletePercentage(user);
  const isProfileComplete = profilePercentage === 100;

  return (
    <>
      <Stack
        direction="row"
        justifyContent=""
        spacing={2}
        alignItems="center"
        sx={{ cursor: isCompleteProfileBtn ? 'default' : 'pointer' }}
        onClick={isCompleteProfileBtn && !isProfileComplete ? undefined : handleCompleteProfile}
      >
        <Typography variant="body1" fontWeight="bold" gutterBottom>
          Complete your profile
        </Typography>
        {isCompleteProfileBtn && !isProfileComplete && (
          <UiButton
            variant="outlined"
            size="small"
            text="Complete Your Profile"
            onClick={handleCompleteProfile}
          />
        )}
      </Stack>
      <Box display="flex" alignItems="center">
        <LinearProgress
          variant="determinate"
          value={profilePercentage}
          sx={{
            height: height || 15,
            borderRadius: 5,
            flex: 1,
            "& .MuiLinearProgress-bar": {
              backgroundColor: "#007bff",
            },
          }}
        />
        <Typography variant="caption" sx={{ marginLeft: 1 }}>
          {profilePercentage}%
        </Typography>
      </Box>
    </>
  );
};

export default ProfileProgress;
