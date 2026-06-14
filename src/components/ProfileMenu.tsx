import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronDown, LogOut, User as UserIcon, Settings } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { Avatar, cx } from './ui'
import { roleLabel } from '../lib/roles'

export function ProfileMenu({ dark = false, subtitle }: { dark?: boolean; subtitle?: string }) {
  const { user, logout } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  if (!user) return null

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={cx(
          'flex items-center gap-2 rounded-xl border px-2 py-1.5 transition',
          dark
            ? 'border-white/10 bg-white/5 hover:bg-white/10'
            : 'border-gray-200 bg-white hover:bg-gray-50',
        )}
      >
        <Avatar src={user.avatar!} alt={user.name} size={32} />
        <span className="hidden text-left sm:block">
          <span className={cx('block text-sm font-bold leading-tight', dark ? 'text-white' : 'text-ink-900')}>
            {user.name}
          </span>
          <span className={cx('block text-[11px] leading-tight', dark ? 'text-white/50' : 'text-gray-400')}>
            {subtitle ?? roleLabel[user.role]}
          </span>
        </span>
        <ChevronDown className={cx('h-4 w-4', dark ? 'text-white/60' : 'text-gray-400')} />
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-56 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft">
          <div className="border-b border-gray-100 px-4 py-3">
            <p className="text-sm font-bold text-ink-900">{user.name}</p>
            <p className="truncate text-xs text-gray-400">{user.email}</p>
          </div>
          <div className="p-1.5">
            <button
              onClick={() => {
                setOpen(false)
                navigate('/profile')
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-gray-50"
            >
              <UserIcon className="h-4 w-4" /> My Profile
            </button>
            <button
              onClick={() => {
                setOpen(false)
                navigate('/dashboard/settings')
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-gray-50"
            >
              <Settings className="h-4 w-4" /> Settings
            </button>
            <button
              onClick={() => {
                logout()
                navigate('/login')
              }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
            >
              <LogOut className="h-4 w-4" /> Log out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
