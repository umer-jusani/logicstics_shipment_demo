import parsePhoneNumberFromString from 'libphonenumber-js'
import * as yup from 'yup'

const profileSchema = yup.object().shape({
  first_name: yup
    .string()
    .matches(/^[A-Za-z\s]+$/, 'First name should contain only letters')
    .min(3, 'First name must be at least 3 characters long')
    .max(20, 'First name must be at most 20 characters long')
    .required('First name is required'),
  last_name: yup
    .string()
    .matches(/^[A-Za-z\s]+$/, 'Last name should contain only letters')
    .min(3, 'Last name must be at least 3 characters long')
    .max(20, 'Last name must be at most 20 characters long')
    .required('Last name is required'),
  email: yup
    .string()
    .trim()
    .email('Please enter a valid email')
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      'Please enter a valid email format'
    )
    .required('Email is required'),

  phone_no: yup
    .string()
    .nullable()
    .test(
      'is-valid-phone',
      'Invalid phone number format for selected country',
      function (value) {
        const { country_id } = this.parent
        if (!value || !country_id?.code) return true // Skip validation if phone number or country is missing
        try {
          const phoneNumber = parsePhoneNumberFromString(value)
          if (!phoneNumber) return false

          console.log('Parsed Phone Number:', phoneNumber)

          // Check if the detected country matches the selected country
          if (phoneNumber.country !== country_id.code) {
            console.error(
              `Phone number country mismatch: Expected ${country_id.code}, but got ${phoneNumber.country}`
            )
            return false
          }

          return phoneNumber.isValid()
        } catch (error) {
          console.error('Phone number parsing error:', error)
          return false
        }
      }
    ),
  country_id: yup
    .mixed()
    .nullable()
    .transform((value) => (value?.id ? value : ''))
    .optional(),
  company_type_id: yup
    .mixed()
    .nullable()
    .transform((value) => (value?.id ? value.id : ''))
    .optional(),
})

export default profileSchema
