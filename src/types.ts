export type Role = 'customer' | 'chef' | 'staff' | 'owner' | 'admin'

export type StaffKind = 'waiter' | 'waitress' | 'hygiene'

export interface User {
  id: string
  name: string
  email: string
  role: Role
  avatar?: string
  staffKind?: StaffKind
  restaurantName?: string
  title?: string
  location?: string
  joined?: string
}

export interface AppNotification {
  id: string
  title: string
  body: string
  time: string
  read: boolean
  kind: 'order' | 'hire' | 'system' | 'message' | 'favorite'
  forUserId?: string
}

export interface MenuItem {
  id: string
  name: string
  price: number
  category: 'Appetizers' | 'Main Course' | 'Desserts' | 'Drinks'
  description: string
  image: string
  tag?: string
  spicy?: boolean
}

export interface CartLine {
  itemId: string
  qty: number
}

export interface Order {
  id: string
  customer: string
  table: string
  avatar: string
  items: { name: string; qty: number }[]
  total: number
  time: string
  status: 'New Order' | 'In Progress' | 'Delivered' | 'Rejected'
}

export interface StaffMember {
  id: string
  name: string
  table: string
  avatar: string
  role: string
  orders?: { name: string; qty: number }[]
  total?: number
  time: string
  status: string
  state: 'Present' | 'Absent'
}

export interface Chef {
  id: string
  name: string
  title: string
  specialty: string
  experience: string
  rating: number
  location: string
  tags: string[]
  image: string
  availability: 'Available Now' | 'Next Week' | 'Contract'
  verified?: boolean
}

export interface Client {
  id: string
  name: string
  city: string
  category: 'RESTO' | 'HOTEL' | 'PUB'
  signup: string
  plan: string
  status: 'Active' | 'Trial' | 'Pending'
}

export interface JobPosting {
  id: string
  title: string
  restaurant: string
  location: string
  pay: string
  type: string
  posted: string
}

export interface ChefApplication {
  id: string
  jobTitle: string
  restaurant: string
  appliedOn: string
  status: 'Under Review' | 'Hired' | 'Rejected'
}

export interface ChefProfileData {
  headline: string
  bio: string
  job: string
  studies: string
  experienceYears: string
  specialties: string
  available: boolean
}
