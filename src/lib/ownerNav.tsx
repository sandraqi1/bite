import { LayoutDashboard, ClipboardList, BookOpen, Grid3x3, Settings, Users } from 'lucide-react'
import type { NavItem } from '../components/DashboardLayout'

export const ownerNav: NavItem[] = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboard/orders', label: 'Orders', icon: ClipboardList, badge: 8 },
  { to: '/dashboard/staff', label: 'Staff', icon: Users },
  { to: '/dashboard/menu', label: 'Menu', icon: BookOpen },
  { to: '/dashboard/tables', label: 'Tables', icon: Grid3x3 },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
]

export const ownerLive = [
  { label: 'New Orders', value: 5 },
  { label: 'In Progress', value: 3 },
  { label: 'Delivered Today', value: 24 },
]
