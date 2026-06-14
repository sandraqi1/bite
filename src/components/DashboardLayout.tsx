import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { Search } from 'lucide-react'
import { Avatar, Logo, cx } from './ui'
import { NotificationBell } from './NotificationBell'
import { ProfileMenu } from './ProfileMenu'
import { useApp } from '../context/AppContext'

export interface NavItem {
  to: string
  label: string
  icon: LucideIcon
  badge?: number
}

interface LiveRow {
  label: string
  value: string | number
  accent?: boolean
}

export function DashboardLayout({
  nav,
  sectionLabel = 'Main Menu',
  liveTitle = 'Live Status',
  live,
  liveFooter,
  quickAction,
  title,
  subtitle,
  searchPlaceholder = 'Search orders, customers...',
  headerActions,
  children,
}: {
  nav: NavItem[]
  sectionLabel?: string
  liveTitle?: string
  live?: LiveRow[]
  liveFooter?: ReactNode
  quickAction?: ReactNode
  title: string
  subtitle?: string
  searchPlaceholder?: string
  headerActions?: ReactNode
  children: ReactNode
}) {
  const { user } = useApp()

  return (
    <div className="flex min-h-screen bg-ink-900 p-2 sm:p-3">
      {/* Sidebar */}
      <aside className="sticky top-3 hidden h-[calc(100vh-1.5rem)] w-64 flex-shrink-0 flex-col rounded-3xl bg-ink-900 px-4 py-5 text-white lg:flex">
        <div className="px-2">
          <Logo dark size="md" to="/" />
        </div>

        <p className="mt-8 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">
          {sectionLabel}
        </p>
        <nav className="mt-2 space-y-1">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cx(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition',
                  isActive
                    ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                    : 'text-white/60 hover:bg-white/5 hover:text-white',
                )
              }
            >
              <item.icon className="h-[18px] w-[18px]" />
              <span className="flex-1">{item.label}</span>
              {item.badge != null && (
                <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
                  {item.badge}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {live && (
          <div className="mt-8">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-white/40">
              {liveTitle}
            </p>
            <div className="mt-2 rounded-2xl border border-white/10 p-3 text-sm">
              {live.map((row) => (
                <div key={row.label} className="flex items-center justify-between py-1">
                  <span className="text-white/60">{row.label}</span>
                  <span className={cx('font-bold', row.accent ? 'text-rose-400' : 'text-white')}>
                    {row.value}
                  </span>
                </div>
              ))}
              {liveFooter && <div className="mt-2 border-t border-white/10 pt-2">{liveFooter}</div>}
            </div>
          </div>
        )}

        {quickAction && <div className="mt-6">{quickAction}</div>}

        <div className="mt-auto flex items-center gap-3 rounded-2xl border border-white/10 p-2.5">
          <Avatar src={user?.avatar ?? ''} alt={user?.name ?? ''} size={36} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">{user?.name}</p>
            <p className="truncate text-[11px] text-white/40">Manager</p>
          </div>
        </div>
      </aside>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="m-1 flex-1 overflow-hidden rounded-3xl bg-[#f6f7f9]">
          <header className="flex flex-wrap items-center justify-between gap-3 px-5 py-5 sm:px-7">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-ink-900">{title}</h1>
              {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  placeholder={searchPlaceholder}
                  className="w-64 rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
                />
              </div>
              {headerActions}
              <NotificationBell />
              <ProfileMenu subtitle={user?.restaurantName} />
            </div>
          </header>
          <div className="px-5 pb-8 sm:px-7">{children}</div>
        </div>
      </div>
    </div>
  )
}
