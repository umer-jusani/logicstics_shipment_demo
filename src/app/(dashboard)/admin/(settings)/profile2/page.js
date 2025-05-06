"use client";
import { DollarIcon } from "@/assests";
import SectionWrapper from "@/shared/common-layouts/section-wrapper/sectionWrapper";
import { FLOW_SPACER } from "@/shared/constant/constant";
import UIDatePicker from "@/shared/form-control/DatePicker";
import InputField from "@/shared/form-control/InputField";
import SelectBox from "@/shared/form-control/select-box";
import UISwitch from "@/shared/form-control/Switch";
import SliderWrapper from "@/shared/pure-components/animation-wrapper/SliderWrapper";
import BackButton from "@/shared/pure-components/back-button/BackButton";
import UIButton from "@/shared/pure-components/button/button";
import ProfileProgress from "@/shared/pure-components/progress-bar/ProfileProgress";
import { Box, LinearProgress, Stack, Typography } from "@mui/material";
import dayjs from "dayjs";
import { useRef, useState } from "react";

const forms = [
  {
    id: 5,
    label: "Account Type",
    placeholder: "Account Type",
    type: "select_box",
  },
  { id: 1, label: "Account Holder Name", placeholder: "Account Holder Name" },
  { id: 2, label: "Account Number", placeholder: "Account Number" },
  { id: 3, label: "CVC", placeholder: "CVC" },
  {
    id: 4,
    label: "Expiry Date",
    type: "date_picker",
    placeholder: "Expiry Date",
  },
];

const page = () => {
  const [direction, setDirection] = useState("next");
  const [answers, setAnswers] = useState(Array(forms.length).fill(""));
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const containerRef = useRef(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const handleDatePicker = (date) => {
    dayjs(date).startOf("d").toISOString();
    const formattedDate = date ? dayjs(date).format("YYYY-MM-DD") : null;
    setSelectedDate(date);
  };

  const handleChange = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (
      typeof answers[currentQuestion] == "string"
        ? answers[currentQuestion].trim() !== ""
        : answers[currentQuestion]
    ) {
      setDirection("next");
      setTimeout(() => {
        setCurrentQuestion((prev) => prev + 1);
        containerRef.current.children[currentQuestion + 1];
      }, 0);
    }
  };

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setDirection("back");
      setTimeout(() => {
        setCurrentQuestion((prev) => prev - 1);
        containerRef.current.children[currentQuestion - 1]?.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
      }, 0);
    }
  };

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* <BackButton /> */}

      <SectionWrapper>
        <Stack data-role="header">
          <Typography variant="h5" fontWeight={"bold"}>
            My Profile
          </Typography>
        </Stack>

        <Stack data-role="content">
          {/* ProgressBar */}
          <Stack mb={3} spacing={1} mr={12}>
            <ProfileProgress value={90} />
            <Typography variant="subtitle2" color="textDisabled">
              You’re almost there!
            </Typography>
          </Stack>

          {/* Connect Your Bank Account */}
          <Stack>
            <Stack>
              <Typography variant="h6" fontWeight={"bold"}>
                Connect Your Bank Account
              </Typography>
              <Typography variant="caption">
                We use Stripe to process payments. Your bank account will be
                used for payouts when you win or post a tender.
              </Typography>
            </Stack>

            {forms.map((ele, index) => (
              <Box key={ele.id}>
                <SliderWrapper
                  // key={ele.id}
                  direction={direction}
                  styles={{ width: "min(700px, 100%)" }}
                  height="40vh"
                  current={currentQuestion}
                  index={index}
                  item={ele}
                >
                  {ele.type == "date_picker" ? (
                    <UIDatePicker
                      name="date"
                      placeholder={ele.placeholder}
                      value={selectedDate}
                      onChange={(e) => handleDatePicker(e, index)}
                      sx={{ width: "100%" }}
                      errorMessage=""
                    />
                  ) : ele.type == "select_box" ? (
                    <SelectBox
                      name="Size"
                      sx={{ width: "100%" }}
                      label={ele.placeholder}
                      items={[
                        { label: "All", value: "all" },
                        { label: "Outsource", value: "outSource" },
                        { label: "In-House", value: "inHouse" },
                      ]}
                      handleChange={(e) => handleChange(index, e.target.value)}
                    />
                  ) : ele.type == "switch" ? (
                    <UISwitch
                      name="customSwitch"
                      size="medium"
                      // checked={checked}
                      onChange={(e) => handleChange(index, e)}
                    />
                  ) : (
                    <InputField
                      type={ele.variant}
                      fullWidth={true}
                      label={ele.placeholder}
                      icon={ele.icon}
                      onChange={(e) => handleChange(index, e.target.value)}
                      sx={{ width: "100%" }}
                    />
                  )}
                  <Stack
                    direction={"row"}
                    mt={5}
                    justifyContent={"flex-end"}
                    gap={2}
                  >
                    <UIButton
                      variant="contained"
                      callback={handleNext}
                      disabled={
                        typeof answers[index] == "string"
                          ? answers[index].trim() == ""
                          : answers[index]
                      }
                    >
                      Next
                    </UIButton>
                    <UIButton
                      variant="outlined"
                      callback={handlePrev}
                      disabled={currentQuestion === 0}
                    >
                      Back
                    </UIButton>
                  </Stack>
                </SliderWrapper>
              </Box>
            ))}

            <Stack direction="row" spacing={2}>
              <UIButton>Save Changes</UIButton>
              <UIButton variant="outlined" color="text">
                Cancel
              </UIButton>
            </Stack>
          </Stack>
        </Stack>
      </SectionWrapper>
    </Stack>
  );
};

export default page;
