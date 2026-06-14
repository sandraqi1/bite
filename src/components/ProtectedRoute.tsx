import { Navigate, useLocation } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useApp } from '../context/AppContext'
import { roleHome } from '../lib/roles'
import type { Role } from '../types'

export function ProtectedRoute({
  children,
  allow,
}: {
  children: ReactNode
  allow?: Role[]
}) {
  const { user } = useApp()
  const location = useLocation()

  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />
  if (allow && !allow.includes(user.role)) return <Navigate to={roleHome[user.role]} replace />
  return <>{children}</>
}
