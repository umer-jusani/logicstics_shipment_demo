"use client";
import SectionWrapper from "@/shared/common-layouts/section-wrapper/sectionWrapper";
import UiButton from "@/shared/components/UiButton";
import { FLOW_SPACER } from "@/shared/constant/constant";
import { useToast } from "@/shared/context/ToastContext";
import InputField from "@/shared/form-control/InputField";
import ApiManager from "@/shared/hoc/useApiManager";
import BackButton from "@/shared/pure-components/back-button/BackButton";
import resetPasswordSchema from "@/shared/schemas/resetPasswordSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  Stack,
  Typography
} from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
const ResetPassword = () => {
  const router = useRouter();
  const { showToast } = useToast();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm({ resolver: yupResolver(resetPasswordSchema) });
  const { user } = useSelector((state) => state.appReducer);
  const [loading, setLoading] = useState(false);
  const onSubmit = async (formData) => {
    setLoading(true);
    try {
      const { data } = await ApiManager({
        method: "patch",
        path: "/users/change-password",
        params: formData,
      });
      showToast(data?.message || "Password updated successfully");
      router.push(
        `/${user?.role === "transporter" ? "transport" : user?.role.replace("_", "-")}/dashboard`
      );
      reset({
        password: "",
        new_password: "",
        confirm_password: "",
      });
    } catch (error) {
      console.log(error);
      if (error?.status === 422 && error?.response?.data?.details) {
        Object.entries(error?.response?.data?.details).forEach(([field, message]) => {
          setError(field, { type: "server", message });
        });
      } else {
        showToast(
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong",
          "error"
        );
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <Stack spacing={FLOW_SPACER}>
      <BackButton />
      <SectionWrapper>
        <Stack spacing={0.5} data-role="header">
          <Typography variant="h4" fontWeight="bold">
            Reset Password
          </Typography>
        </Stack>
        <Stack
          display={"inline-block"}
          spacing={4}
          component={"form"}
          onSubmit={handleSubmit(onSubmit)}
          data-role="content"
        >
          <Stack
            display={"inline-block"}
            spacing={2}
            justifyContent={"center"}
            alignItems={"center"}
            width={"100%"}
          >
            <InputField
              fullWidth
              label="Old Password"
              type="password"
              variant="outlined"
              margin="none"
              name="password"
              control={control}
              errors={errors?.password}
            />
            <InputField
              fullWidth
              label="New Password"
              type="password"
              name="new_password"
              control={control}
              errors={errors?.new_password}
            />
            <InputField
              label="Confirm Password"
              type="password"
              variant="outlined"
              margin="none"
              name="confirm_password"
              control={control}
              errors={errors?.confirm_password}
            />
          </Stack>

          <UiButton
            fullWidth
            variant="contained"
            type="submit"
            text="Reset Password"
            isLoading={loading}
          />
        </Stack>
      </SectionWrapper>
    </Stack>
  );
};

export default ResetPassword;
