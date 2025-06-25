import { ProductOne } from '@/assests'
import {
  Cancel,
  CheckCircle,
  EditNote,
  PendingActions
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
  "In Progress": {
    label: 'In Progress',
    color: '#FFD580',
    icon: PendingActions,
  },
  Completed: { label: 'Completed', color: '#90EE90', icon: CheckCircle },
  Cancelled: { label: 'Cancelled', color: '#FFB6C1', icon: Cancel },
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

export const ProfileMenus = [{ id: 2, path: '/login', label: 'Logout' }]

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