import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import { ProtectedRoute } from './components/ProtectedRoute'
import { roleHome } from './lib/roles'

import Landing from './pages/Landing'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import Profile from './pages/Profile'

import Onboarding from './pages/owner/Onboarding'
import OwnerDashboard from './pages/owner/Dashboard'
import Orders from './pages/owner/Orders'
import StaffPage from './pages/owner/Staff'
import MenuManager from './pages/owner/MenuManager'
import Tables from './pages/owner/Tables'
import Settings from './pages/owner/Settings'

import AdminOverview from './pages/admin/Overview'

import RestaurantMenu from './pages/customer/RestaurantMenu'
import Favorites from './pages/customer/Favorites'

import Discover from './pages/chef/Discover'
import Marketplace from './pages/chef/Marketplace'
import ChefProfile from './pages/chef/ChefProfile'
import Applications from './pages/chef/Applications'

import Chat from './pages/staff/Chat'
import Attendance from './pages/staff/Attendance'

function HomeRedirect() {
  const { user } = useApp()
  return <Navigate to={user ? roleHome[user.role] : '/'} replace />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<HomeRedirect />} />

      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      {/* Owner */}
      <Route path="/onboarding" element={<ProtectedRoute allow={['owner']}><Onboarding /></ProtectedRoute>} />
      <Route path="/dashboard" element={<ProtectedRoute allow={['owner']}><OwnerDashboard /></ProtectedRoute>} />
      <Route path="/dashboard/orders" element={<ProtectedRoute allow={['owner']}><Orders /></ProtectedRoute>} />
      <Route path="/dashboard/staff" element={<ProtectedRoute allow={['owner']}><StaffPage /></ProtectedRoute>} />
      <Route path="/dashboard/menu" element={<ProtectedRoute allow={['owner']}><MenuManager /></ProtectedRoute>} />
      <Route path="/dashboard/tables" element={<ProtectedRoute allow={['owner']}><Tables /></ProtectedRoute>} />
      <Route path="/dashboard/settings" element={<ProtectedRoute allow={['owner']}><Settings /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute allow={['admin']}><AdminOverview /></ProtectedRoute>} />

      {/* Customer */}
      <Route path="/app/menu" element={<RestaurantMenu />} />
      <Route path="/app/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />

      {/* Chef */}
      <Route path="/chef" element={<Discover />} />
      <Route path="/chef/marketplace" element={<Marketplace />} />
      <Route path="/chef/profile" element={<ProtectedRoute allow={['chef', 'owner']}><ChefProfile /></ProtectedRoute>} />
      <Route path="/chef/applications" element={<ProtectedRoute allow={['chef']}><Applications /></ProtectedRoute>} />

      {/* Staff */}
      <Route path="/app/chat" element={<ProtectedRoute allow={['staff', 'owner']}><Chat /></ProtectedRoute>} />
      <Route path="/app/attendance" element={<ProtectedRoute allow={['staff', 'owner']}><Attendance /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  )
}
