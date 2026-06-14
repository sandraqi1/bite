import type { Role } from '../types'

export const roleHome: Record<Role, string> = {
  customer: '/app/menu',
  chef: '/chef',
  staff: '/app/chat',
  owner: '/dashboard/orders',
  admin: '/admin',
}

export const roleLabel: Record<Role, string> = {
  customer: 'Customer',
  chef: 'Chef',
  staff: 'Staff',
  owner: 'Restaurant Owner',
  admin: 'Platform Admin',
}
