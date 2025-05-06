"use client";
import { MoreHorizIcon, userImage } from "@/assests";
import Profile from "@/shared/common-layouts/header/Profile";
import SectionWrapper from "@/shared/common-layouts/section-wrapper/sectionWrapper";
import {
  dropdownList,
  FLOW_SPACER,
  messages,
} from "@/shared/constant/constant";
import InputField from "@/shared/form-control/InputField";
import ChatBubble from "@/shared/pure-components/chat-bubble/ChatBubble";
import ThreeDotDropdown from "@/shared/pure-components/three-dot-dropdown/ThreeDotDropdown";
import AttachmentIcon from "@mui/icons-material/Attachment";
import SendIcon from "@mui/icons-material/Send";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import { useState } from "react";

const ChatRoom = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [showAttachment, setShowAttachment] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setShowAttachment(false);
    // Here you would typically handle the file upload
  };

  // Open the dropdown
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* Heading */}
      <Typography variant="h4" fontWeight={"bold"}>
        Chats
      </Typography>

      {/* soring */}
      <SectionWrapper
        color={"none"}
        padding={{
          xs: "1.5rem 0.5rem 1rem 0.5rem",
          md: "1.5rem 2rem 1rem 2rem",
        }}
      >
        <Stack
          width={"100%"}
          data-role="header"
          spacing={2.5}
          justifyContent={"space-between"}
          direction={"row"}
          alignItems={"center"}
        >
          <Profile dropdown={false} />

          <Box>
            <IconButton onClick={handleClick}>
              <MoreHorizIcon />
            </IconButton>
            <ThreeDotDropdown
              setAnchorEl={setAnchorEl}
              anchorEl={anchorEl}
              dropdownList={dropdownList}
            />
          </Box>
        </Stack>

        <Box data-role="content" bgcolor={"background.default"}>
          <Stack
            direction={"column"}
            rowGap={2}
            height={"calc(100vh - 20vh)"}
            sx={{
              overflowY: "auto",
              scrollbarWidth: "none",
              "&::-webkit-scrollbar": {
                display: "none",
              },
            }}
          >
            {messages?.map((user, i) => (
              <ChatBubble
                key={`${user.id}-${i}`}
                message={user.message}
                name={user.name}
                time="02:10"
                isadmin={user.id === "admin" ? "true" : undefined}
                avatar={userImage?.src || userImage}
              />
            ))}
          </Stack>
          <Stack
            marginTop={3}
            direction="row"
            spacing={0.5}
            alignItems="center"
            position="relative"
          >
            <InputField
              placeholder={
                selectedFile
                  ? `File selected: ${selectedFile.name}`
                  : "Type here"
              }
              sx={{ flex: 1, height: 45 }}
            />

            <Stack width={50} height={45} borderRadius={1}>
              <Button
                onClick={() => setShowAttachment(!showAttachment)}
                sx={{
                  minWidth: "auto",
                  width: "100%",
                  height: "100%",
                  px: "12px",
                  py: "10px",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  backgroundColor: "background.paper",
                  color: showAttachment ? "primary.main" : "inherit",
                }}
              >
                <AttachmentIcon />
              </Button>
            </Stack>
            <Stack
              width={45}
              height={45}
              bgcolor={"primary.main"}
              borderRadius={1}
            >
              <Button
                sx={{
                  minWidth: "auto",
                  width: "100%",
                  height: "100%",
                  p: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <SendIcon sx={{ color: "#fff" }} />
              </Button>
            </Stack>
          </Stack>
        </Box>
      </SectionWrapper>
    </Stack>
  );
};

export default ChatRoom;
