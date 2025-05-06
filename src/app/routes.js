'use client'
//home
import AddHomeOutlinedIcon from '@mui/icons-material/AddHomeOutlined'
import HomeIcon from '@mui/icons-material/Home'
//employees
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline'
//certificates
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined'
//applicants
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
//transaction
import AdjustIcon from '@mui/icons-material/Adjust'
//posted-jobs
import BusinessCenterOutlinedIcon from '@mui/icons-material/BusinessCenterOutlined'
import HowToRegIcon from '@mui/icons-material/HowToReg'
import {
  ChatIcon,
  DashboardIcon,
  GavelIcon,
  LibraryBooksIcon,
  PaidIcon,
  StarBorderIcon,
} from '@/assests'
import { MonetizationOn, Money } from '@mui/icons-material'
// portfolio

let sideBarRoutes = {
  organization: [
    {
      id: 0,
      title: 'Home',
      href: '/organization/home',
      icon: {
        filled: <HomeIcon />,
        outline: <AddHomeOutlinedIcon />,
      },
    },
    {
      id: 1,
      title: 'Dashboard',
      href: '/organization/dashboard',
      icon: {
        filled: <DashboardIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 2,
      title: 'Tenders',
      icon: {
        filled: <GavelIcon />,
        outline: <PeopleOutlineIcon />,
      },
      children: [
        {
          id: 1,
          title: 'My Tenders',
          href: '/organization/tenders',
          icon: {
            filled: <AdjustIcon />,
            outline: <PeopleOutlineIcon />,
          },
        },
        {
          id: 2,
          title: 'All Tenders',
          href: '/organization/tenders/all',
          icon: {
            filled: <AdjustIcon />,
            outline: <PeopleOutlineIcon />,
          },
        },
      ],
    },
    {
      id: 2,
      title: 'Bids',
      href: '/organization/bids',
      icon: {
        filled: <HowToRegIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 3,
      title: 'Chats',
      href: '/organization/chats',
      icon: {
        filled: <ChatIcon />,
        outline: <SchoolOutlinedIcon />,
      },
    },
    // {
    //   id: 4,
    //   title: 'My Favorites',
    //   href: '/organization/my-favorites',
    //   icon: {
    //     filled: <StarBorderIcon />,
    //     outline: <BusinessCenterOutlinedIcon />,
    //   },
    // },
    // {
    //   id: 5,
    //   title: 'Library',
    //   href: '/organization/library',
    //   icon: {
    //     filled: <LibraryBooksIcon />,
    //     outline: <PersonOutlineOutlinedIcon />,
    //   },
    // },
    {
      id: 6,
      title: 'Spendings',
      href: '/organization/spendings',
      icon: {
        filled: <Money />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 7,
      title: 'Earnings',
      href: '/organization/earnings',
      icon: {
        filled: <MonetizationOn />,
        outline: <PeopleOutlineIcon />,
      },
    },
  ],
  super_admin: [
    {
      id: 0,
      title: 'Dashboard',
      href: '/admin/dashboard',
      icon: {
        filled: <DashboardIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 1,
      title: 'Users',
      href: '/admin/users',
      icon: {
        filled: <PersonOutlineOutlinedIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 2,
      title: 'Platform Fees',
      href: '/admin/platform-fees',
      icon: {
        filled: <PaidIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 3,
      title: 'Tenders',
      href: '/admin/tenders',
      icon: {
        filled: <GavelIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 4,
      title: 'Chats',
      href: '/admin/chats',
      icon: {
        filled: <ChatIcon />,
        outline: <SchoolOutlinedIcon />,
      },
    },
    // {
    //   id: 3,
    //   title: "Chats",
    //   href: "/organization/chats",
    //   icon: {
    //     filled: <ChatIcon />,
    //     outline: <SchoolOutlinedIcon />,
    //   },
    // },
    // {
    //   id: 4,
    //   title: "My Favorites",
    //   href: "/organization/my-favorites",
    //   icon: {
    //     filled: <StarBorderIcon />,
    //     outline: <BusinessCenterOutlinedIcon />,
    //   },
    // },
    // {
    //   id: 5,
    //   title: "Library",
    //   href: "/organization/library",
    //   icon: {
    //     filled: <LibraryBooksIcon />,
    //     outline: <PersonOutlineOutlinedIcon />,
    //   },
    // },
    // {
    //   id: 6,
    //   title: "Transaction",
    //   href: "/organization/transactions",
    //   icon: {
    //     filled: <PaidIcon />,
    //     outline: <PeopleOutlineIcon />,
    //   },
    // },
    {
      id: 6,
      title: 'Spendings',
      href: '/admin/spendings',
      icon: {
        filled: <Money />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 7,
      title: 'Earnings',
      href: '/admin/earnings',
      icon: {
        filled: <MonetizationOn />,
        outline: <PeopleOutlineIcon />,
      },
    },
  ],
  admin: [
    {
      id: 0,
      title: 'Dashboard',
      href: '/admin/dashboard',
      icon: {
        filled: <DashboardIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 1,
      title: 'Users',
      href: '/admin/users',
      icon: {
        filled: <PersonOutlineOutlinedIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 2,
      title: 'Platform Fees',
      href: '/admin/platform-fees',
      icon: {
        filled: <PaidIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 3,
      title: 'Tenders',
      href: '/admin/tenders',
      icon: {
        filled: <GavelIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 4,
      title: 'Chats',
      href: '/admin/chats',
      icon: {
        filled: <ChatIcon />,
        outline: <SchoolOutlinedIcon />,
      },
    },
    // {
    //   id: 3,
    //   title: "Chats",
    //   href: "/organization/chats",
    //   icon: {
    //     filled: <ChatIcon />,
    //     outline: <SchoolOutlinedIcon />,
    //   },
    // },
    // {
    //   id: 4,
    //   title: "My Favorites",
    //   href: "/organization/my-favorites",
    //   icon: {
    //     filled: <StarBorderIcon />,
    //     outline: <BusinessCenterOutlinedIcon />,
    //   },
    // },
    // {
    //   id: 5,
    //   title: "Library",
    //   href: "/organization/library",
    //   icon: {
    //     filled: <LibraryBooksIcon />,
    //     outline: <PersonOutlineOutlinedIcon />,
    //   },
    // },
    // {
    //   id: 6,
    //   title: "Transaction",
    //   href: "/organization/transactions",
    //   icon: {
    //     filled: <PaidIcon />,
    //     outline: <PeopleOutlineIcon />,
    //   },
    // },
    {
      id: 6,
      title: 'Spendings',
      href: '/admin/spendings',
      icon: {
        filled: <Money />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 7,
      title: 'Earnings',
      href: '/admin/earnings',
      icon: {
        filled: <MonetizationOn />,
        outline: <PeopleOutlineIcon />,
      },
    },
  ],
  transport: [
    {
      id: 0,
      title: 'Home',
      href: '/transport/home',
      icon: {
        filled: <HomeIcon />,
        outline: <AddHomeOutlinedIcon />,
      },
    },
    {
      id: 1,
      title: 'Dashboard',
      href: '/transport/dashboard',
      icon: {
        filled: <DashboardIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 2,
      title: 'My Bids',
      href: '/transport/my-bids',
      icon: {
        filled: <HomeIcon />,
        outline: <AddHomeOutlinedIcon />,
      },
    },
    {
      id: 6,
      title: 'Transaction',
      href: '/transport/transactions',
      icon: {
        filled: <PaidIcon />,
        outline: <PeopleOutlineIcon />,
      },
    },
    {
      id: 3,
      title: 'Chats',
      href: '/transport/chats',
      icon: {
        filled: <ChatIcon />,
        outline: <SchoolOutlinedIcon />,
      },
    },
  ],
}

export { sideBarRoutes }
