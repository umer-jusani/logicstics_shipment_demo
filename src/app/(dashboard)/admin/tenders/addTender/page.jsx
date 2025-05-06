'use client'
import { DollarIcon } from '@/assests'
import SectionWrapper from '@/shared/common-layouts/section-wrapper/sectionWrapper'
import { FLOW_SPACER } from '@/shared/constant/constant'
import UIDatePicker from '@/shared/form-control/DatePicker'
import InputField from '@/shared/form-control/InputField'
import SelectBox from '@/shared/form-control/select-box'
import UISwitch from '@/shared/form-control/Switch'
import SliderWrapper from '@/shared/pure-components/animation-wrapper/SliderWrapper'
import BackButton from '@/shared/pure-components/back-button/BackButton'
import UIButton from '@/shared/pure-components/button/button'
import { Box, Stack, Typography } from '@mui/material'
import dayjs from 'dayjs'
import { useRef, useState } from 'react'

const forms = [
  { id: 1, label: 'Title', placeholder: 'E.g. Gold Ring' },
  {
    id: 2,
    label: 'Tender Type',
    type: 'select_box',
    placeholder: 'Request for Information (RFT)',
  },
  { id: 3, label: 'Category', type: 'select_box', placeholder: 'select' },
  {
    id: 4,
    label: 'Bid Dealdine',
    type: 'date_picker',
    placeholder: 'Expiry Date',
  },
  {
    id: 5,
    label: 'Tender Budget Amount',
    variant: 'number',
    icon: <DollarIcon />,
  },
  { id: 6, label: 'Transporter', type: 'switch' },
]

const AddTender = () => {
  const [selectedDate, setSelectedDate] = useState(null)
  const [answers, setAnswers] = useState(Array(forms.length).fill(''))
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const containerRef = useRef(null)
  const [direction, setDirection] = useState('next')

  const handleChange = (index, value) => {
    const newAnswers = [...answers]
    newAnswers[index] = value
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (
      typeof answers[currentQuestion] == 'string'
        ? answers[currentQuestion].trim() !== ''
        : answers[currentQuestion]
    ) {
      setDirection('next')
      setTimeout(() => {
        setCurrentQuestion((prev) => prev + 1)
        containerRef.current.children[currentQuestion + 1]
      }, 0)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setDirection('back')
      setTimeout(() => {
        setCurrentQuestion((prev) => prev - 1)
        containerRef.current.children[currentQuestion - 1]?.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        })
      }, 0)
    }
  }

  const handleDatePicker = (date, index) => {
    dayjs(date).startOf('d').toISOString()
    const formattedDate = date ? dayjs(date).format('YYYY-MM-DD') : null
    setSelectedDate(date)
    handleChange(index, formattedDate)
  }

  return (
    <Stack spacing={FLOW_SPACER}>
      {/* <BackButton /> */}
      <SectionWrapper>
        <Stack data-role="header">
          <Typography variant="h5" fontWeight={'bold'}>
            Create New Tender
          </Typography>
        </Stack>
        <Stack data-role="content" ref={containerRef}>
          {forms.map((question, index) => (
            <Box key={question.id}>
              <SliderWrapper
                direction={direction}
                current={currentQuestion}
                index={index}
                item={question}
                styles={{ width: 'min(700px, 100%)', mx: 'auto' }}
              >
                <Typography variant="h3" fontWeight={'bold'} mb={3}>
                  {question.label}
                </Typography>
                {question.type == 'date_picker' ? (
                  <UIDatePicker
                    name="date"
                    value={selectedDate}
                    placeholder={question.placeholder}
                    onChange={(e) => handleDatePicker(e, index)}
                    sx={{ width: '100%' }}
                    errorMessage=""
                  />
                ) : question.type == 'select_box' ? (
                  <SelectBox
                    name="Size"
                    sx={{ width: '100%' }}
                    label={question.placeholder}
                    items={[
                      { label: 'All', value: 'all' },
                      { label: 'Outsource', value: 'outSource' },
                      { label: 'In-House', value: 'inHouse' },
                    ]}
                    handleChange={(e) => handleChange(index, e.target.value)}
                  />
                ) : question.type == 'switch' ? (
                  <UISwitch
                    name="customSwitch"
                    size="medium"
                    // checked={checked}
                    onChange={(e) => handleChange(index, e)}
                  />
                ) : (
                  <InputField
                    type={question.variant}
                    fullWidth={true}
                    placeholder={question.placeholder}
                    // label="Title"
                    icon={question.icon}
                    onChange={(e) => handleChange(index, e.target.value)}
                    sx={{ width: '100%' }}
                  />
                )}

                <Stack
                  direction={'row'}
                  mt={5}
                  justifyContent={'flex-end'}
                  gap={2}
                >
                  <UIButton
                    variant="contained"
                    callback={handleNext}
                    disabled={
                      typeof answers[index] == 'string'
                        ? answers[index].trim() == ''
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
        </Stack>
      </SectionWrapper>
    </Stack>
  )
}

export default AddTender
