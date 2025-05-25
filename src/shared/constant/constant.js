import { ProductOne } from '@/assests'
import {
  AddCircle,
  Block,
  Cached,
  Cancel,
  CheckCircle,
  CompareArrows,
  EditNote,
  LocalShipping,
  MarkEmailRead,
  PendingActions,
  ThumbUp,
} from '@mui/icons-material'
import ApiManager from '../hoc/useApiManager'

export const APP_TOKEN = process.env.NEXT_PUBLIC_APP_TOKEN
export const API_URL = process.env.NEXT_PUBLIC_API_URL
export const DRAWER_BREAK_POINT = '(min-width:1000px)'
export const DRAWER_WIDTH = { xs: 260, md: 220, lg: 260 }
export const FLOW_SPACER = { md: 4, xs: 2 }

export const BrandOptions = [
  {
    label: 'Zara',
    value: 'zara',
  },
  {
    label: 'Sheens',
    value: 'sheens',
  },
  {
    label: 'Shahzaib Saeed',
    value: 'shahzaib_saeed',
  },
]

export let status = {
  Pending: { label: 'Pending', color: '#B0BEC5', icon: EditNote },
  in_progress: {
    label: 'In Progress',
    color: '#FFD580',
    icon: PendingActions,
  },
  cancelled: { label: 'Cancelled', color: '#90EE90', icon: CheckCircle },
  rejected: { label: 'Rejected', color: '#FFB6C1', icon: Cancel },
  in_active: { label: 'In Active', color: '#BDBDBD', icon: Block },
  inactive: { label: 'In Active', color: '#BDBDBD', icon: Block },
  active: { label: 'Active', color: '#90EE90', icon: CheckCircle },
  in_transaction: {
    label: 'In Transaction',
    color: '#ADD8E6',
    icon: CompareArrows,
  },
  in_progress: { label: 'In Progress', color: '#D8BFD8', icon: Cached },
  delivered: { label: 'Delivered', color: '#AFEEEE', icon: LocalShipping },
  received: { label: 'Received', color: '#C3FDB8', icon: MarkEmailRead },
  created: { label: 'Created', color: '#C3FDB8', icon: AddCircle },
  accepted: { label: 'Accepted', color: '#90EE90', icon: ThumbUp },
  pending: { label: 'Pending', color: '#FFD580' },
  success: { label: 'Success', color: '#90EE90' },
  failed: { label: 'Failed', color: '#FFB6C1' },
  REVERSED: { label: 'Reversed', color: '#FFB6C1' },
  PAID: { label: 'Paid', color: '#90EE90' },
  total_count: { label: 'Total', color: '#87CEEB' },
}

export const orderStatus = [
  {
    label: 'Pending',
    value: 'Pending',
  },
  {
    label: 'In Progress',
    value: 'In Progress',
  },
  {
    label: 'Cancelled',
    value: 'Cancelled',
  },
  {
    label: 'Completed',
    value: 'Completed',
  },
]

export const transactionStatus = [
  { label: 'All', value: '' },
  { label: 'Success', value: 'success' },
  { label: 'Pending', value: 'pending' },
  { label: 'Failed', value: 'failed' },
]

export const TENDER_STATUS = [
  { label: 'Draft', value: 'draft' },
  { label: 'Pending approval', value: 'pending_approval' },
  { label: 'Approved', value: 'approved' },
  { label: 'Rejected', value: 'rejected' },
  { label: 'In active', value: 'in_active' },
  { label: 'In transaction', value: 'in_transaction' },
  { label: 'In progress', value: 'in_progress' },
  { label: 'Delivered', value: 'delivered' },
  { label: 'Received', value: 'received' },
]

export const companyInformation = [
  { id: 1, title: 'Bussiness Type', value: 'Software Development' },
  { id: 2, title: 'Location', value: 'New York' },
  { id: 3, title: 'Since', value: '1998' },
  { id: 4, title: 'Phone', value: '+00 000 000 000' },
  { id: 5, title: 'Email Address', value: 'abc@gmail.com' },
]
export const dummyNotifications = [
  {
    is_read: true,
    notification: {
      id: '1a2b3c4d-1234-5678-9abc-def012345678',
      title: 'Hurry! A user purchased subscription',
      message: 'Plan Monthly Plan has been subscribed by user John Doe',
      notification_type: 'transactional',
      template: 'subscription-purchased',
      status: 'success',
      created_at: '2025-03-23T02:00:00.000Z',
      updated_at: '2025-03-23T02:01:00.000Z',
    },
  },
  {
    is_read: false,
    notification: {
      id: '2b3c4d5e-2345-6789-abcd-ef0123456789',
      title: 'Payment Failed!',
      message: "User Jane Smith's payment for the Yearly Plan failed",
      notification_type: 'alert',
      template: 'payment-failed',
      status: 'failed',
      created_at: '2025-03-23T03:15:30.000Z',
      updated_at: '2025-03-23T03:16:00.000Z',
    },
  },
  {
    is_read: true,
    notification: {
      id: '3c4d5e6f-3456-789a-bcde-f01234567890',
      title: 'New User Signed Up',
      message: 'User Alice Johnson has signed up for an account',
      notification_type: 'informational',
      template: 'user-signup',
      status: 'delivered',
      created_at: '2025-03-23T04:45:20.000Z',
      updated_at: '2025-03-23T04:46:10.000Z',
    },
  },
]

export function getNotificationRoute(role, entityType, entityId) {
  if (!role || !entityType || !entityId) return null

  switch (entityType) {
    case 'tender':
      return `/${role}/tenders/${entityId}`
    // Screen Not Created Yet
    case 'chat':
      return `/${role}/chats/?id=${entityId}`
    case 'transaction':
      return `/${role}/spending`
    case 'bid':
      return `/${role}/bids/${entityId}`

    default:
      return `/${role}/tenders/${entityId}`
  }
}

export const ProfileMenus = [{ id: 2, path: '/login', label: 'Logout' }]

export const getProfileCompletePercentage = (profile) => {
  let totalPercentageByDefault = 50
  const { payment_method_status, connect_account_status } = profile || {}

  if (payment_method_status == 'provided') totalPercentageByDefault += 25
  if (payment_method_status == 'under_review') totalPercentageByDefault += 15
  if (connect_account_status == 'connected') totalPercentageByDefault += 25

  return totalPercentageByDefault
}

export const products = [
  {
    id: 1,
    name: 'Gold Ring With Clear Stones',
    quantity: 78,
    targetPrice: 500,
    image: ProductOne,
  },
  {
    id: 2,
    name: 'Gold Ring With Clear Stones',
    quantity: 78,
    targetPrice: 500,
    image: ProductOne,
  },
  {
    id: 3,
    name: 'Gold Ring With Clear Stones',
    quantity: 78,
    targetPrice: 500,
    image: ProductOne,
  },
]

export const dropdownList = [
  {
    id: 0,
    label: 'Remove Tranporter',
    path: '',
  },
  {
    id: 1,
    label: 'Delete Group',
    path: '',
  },
  {
    id: 2,
    label: 'Cancel Bid',
    path: '',
  },
]
export const messages = [
  {
    id: 'user',
    name: 'ahmed',
    message:
      'Lorem ipsum dolor sit amet consectetur adipisicing   sit amet consectetur adipisicing e sit amet consectetur adipisicing eelit.',
  },
  {
    id: 'admin',
    name: 'umer',
    message:
      'Lorem ipsum dolor sit amet consectetur adipisicing   sit amet consectetur adipisicing e sit amet consectetur adipisicing eelit.',
  },
  {
    id: 'user',
    name: 'xyz',
    message:
      'Lorem ipsum dolor sit amet consectetur adipisicing   sit amet consectetur adipisicing e sit amet consectetur adipisicing eelit.',
  },
  {
    id: 'user',
    name: 'xyz',
    message:
      'Lorem ipsum dolor sit amet consectetur adipisicing   sit amet consectetur adipisicing e sit amet consectetur adipisicing eelit.',
  },
  {
    id: 'user',
    name: 'xyz',
    message:
      'Lorem ipsum dolor sit amet consectetur adipisicing   sit amet consectetur adipisicing e sit amet consectetur adipisicing eelit.',
  },
  {
    id: 'user',
    name: 'xyz',
    message:
      'Lorem ipsum dolor sit amet consectetur adipisicing   sit amet consectetur adipisicing e sit amet consectetur adipisicing eelit.',
  },
  {
    id: 'user',
    name: 'xyz',
    message:
      'Lorem ipsum dolor sit amet consectetur adipisicing   sit amet consectetur adipisicing e sit amet consectetur adipisicing eelit.',
  },
]
export const selectOptions = {
  super_admin: [
    { label: 'All', value: 'all' },
    { label: 'Organization', value: 'organization' },
    { label: 'Transporter', value: 'transporter' },
    { label: 'Admin', value: 'admin' },
  ],
  admin: [
    { label: 'All', value: 'all' },
    { label: 'Organization', value: 'organization' },
    { label: 'Transporter', value: 'transporter' },
  ],
  status: [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Inactive', value: 'inactive' },
  ],
  role: [
    { label: 'All', value: 'all' },
    { label: 'Organization', value: 'organization' },
    { label: 'Transporter', value: 'transporter' },
    { label: 'Admin', value: 'admin' },
  ],
}
export const createUserSelectOptions = {
  super_admin: [
    { label: 'Organization', value: 'organization' },
    { label: 'Transporter', value: 'transporter' },
    { label: 'Admin', value: 'admin' },
  ],
  admin: [
    { label: 'Organization', value: 'organization' },
    { label: 'Transporter', value: 'transporter' },
  ],
}
export async function addRating(payload = {}) {
  try {
    const { data } = await ApiManager({
      path: '/review-rating',
      method: 'post',
      params: payload,
    })
    // console.log(data)
    return data
  } catch (error) {
    // console.log(error)
    return {
      message: 'Rating Failed',
    }
  }
}

export const valueFormatter = (item) => `${item.value}%`
export const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export const cardStyles = {
  card: {
    borderRadius: 6,
    p: 1,
    bgcolor: '#fdfdfd',
    '&:hover': {
      boxShadow: 20, // Using boxShadow instead of elevation for hover effect
    },
  },
}
export const currentYear = new Date().getFullYear()

export const futureYears = Array.from(
  { length: 11 }, // Get current year + next 10 years
  (_, index) => ({
    label: currentYear + index,
    value: currentYear + index,
  })
)
