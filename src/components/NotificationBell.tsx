import { useEffect, useRef, useState } from 'react'
import { Bell, CheckCheck, ShoppingBag, BriefcaseBusiness, Heart, MessageSquare, Settings } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { cx } from './ui'
import type { AppNotification } from '../types'

const iconFor = (kind: AppNotification['kind']) => {
  switch (kind) {
    case 'order':
      return ShoppingBag
    case 'hire':
      return BriefcaseBusiness
    case 'favorite':
      return Heart
    case 'message':
      return MessageSquare
    default:
      return Settings
  }
}

export function NotificationBell({ dark = false }: { dark?: boolean }) {
  const { notifications, markAllRead, markRead } = useApp()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const unread = notifications.filter((n) => !n.read).length

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Notifications"
        className={cx(
          'relative grid h-10 w-10 place-items-center rounded-xl border transition',
          dark
            ? 'border-white/10 bg-white/5 text-white hover:bg-white/10'
            : 'border-gray-200 bg-white text-ink-700 hover:bg-gray-50',
        )}
      >
        <Bell className="h-5 w-5" />
        {unread > 0 && (
          <span className="absolute -right-1 -top-1 grid h-5 min-w-[20px] place-items-center rounded-full bg-brand-500 px-1 text-[10px] font-bold text-white">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft">
          <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
            <p className="text-sm font-bold text-ink-900">Notifications</p>
            <button
              onClick={markAllRead}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              <CheckCheck className="h-3.5 w-3.5" /> Mark all read
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 && (
              <p className="px-4 py-8 text-center text-sm text-gray-400">No notifications yet</p>
            )}
            {notifications.map((n) => {
              const Icon = iconFor(n.kind)
              return (
                <button
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={cx(
                    'flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-gray-50',
                    !n.read && 'bg-brand-50/50',
                  )}
                >
                  <span className="mt-0.5 grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-600">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold text-ink-900">{n.title}</span>
                    <span className="block truncate text-xs text-gray-500">{n.body}</span>
                    <span className="mt-0.5 block text-[11px] text-gray-400">{n.time}</span>
                  </span>
                  {!n.read && <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-brand-500" />}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
