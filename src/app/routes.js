'use client'
//home
//employees
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline'
//certificates
//applicants
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
//transaction
//posted-jobs
import {
  DashboardIcon,
  Inventory2OutlinedIcon,
  InventoryIcon,
  PaidIcon
} from '@/assests'
// portfolio

let sideBarRoutes = {
  admin: [
    {
      id: 2,
      title: 'Dashboard',
      href: '/admin/dashboard/',
      icon: {
        filled: <PaidIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 0,
      title: 'Orders',
      href: '/admin/orders/',
      icon: {
        filled: <DashboardIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 1,
      title: 'Shipment',
      href: '/admin/shipment/',
      icon: {
        filled: <PersonOutlineOutlinedIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 0,
      title: 'Products',
      href: '/admin/products',
      icon: {
        filled: <InventoryIcon />,
        outline: <Inventory2OutlinedIcon />,
      },
    },
    {
      id: 2,
      title: 'Tracking',
      href: '/admin/tracking/',
      icon: {
        filled: <PaidIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
  ],
}

export { sideBarRoutes }
