import { Stack } from "@mui/material";
import Image from "next/image";
import React from "react";
import { tenderLogo } from "@/assests";
const AuthLogo = () => {
  return (
    <Stack justifyContent={"center"} alignItems={"center"} mb={5}>
      <Stack sx={{ width: "300px" }}>
        <Image
          src={tenderLogo}
          layout="responsive"
          width={150}
          height={70}
          alt="tender-logo"
        />
      </Stack>
    </Stack>
  );
};

export default AuthLogo;
