import { NavLink, Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Logo, cx } from './ui'
import { NotificationBell } from './NotificationBell'
import { ProfileMenu } from './ProfileMenu'
import { useApp } from '../context/AppContext'

export interface TopLink {
  to: string
  label: string
}

export function TopNav({
  links,
  cta,
}: {
  links: TopLink[]
  cta?: ReactNode
}) {
  const { user } = useApp()
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <Logo size="md" />
          <nav className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end
                className={({ isActive }) =>
                  cx(
                    'text-sm font-medium transition',
                    isActive ? 'text-brand-600' : 'text-ink-700 hover:text-brand-600',
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          {cta}
          {user ? (
            <>
              <NotificationBell />
              <ProfileMenu />
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-ink-700 hover:text-brand-600">
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-xl bg-brand-500 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-600"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
