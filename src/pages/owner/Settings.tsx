import { useState } from 'react'
import { Store, Bell, CreditCard, Shield, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Card, Button, Field, Input, cx } from '../../components/ui'
import { ownerNav, ownerLive } from '../../lib/ownerNav'
import { useApp } from '../../context/AppContext'

const sections = [
  { key: 'restaurant', label: 'Restaurant', icon: Store },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'billing', label: 'Billing & Invoices', icon: CreditCard },
  { key: 'security', label: 'Security & Login', icon: Shield },
]

function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-sm text-ink-800">{label}</span>
      <button onClick={onChange} className={cx('relative h-6 w-11 rounded-full transition', on ? 'bg-brand-500' : 'bg-gray-200')}>
        <span className={cx('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition', on ? 'left-[22px]' : 'left-0.5')} />
      </button>
    </div>
  )
}

export default function Settings() {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const [active, setActive] = useState('restaurant')
  const [toggles, setToggles] = useState({ orders: true, marketing: false, weekly: true })

  return (
    <DashboardLayout
      nav={ownerNav}
      live={ownerLive}
      liveFooter={<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Kitchen Open</span>}
      title="Settings"
      subtitle="Manage your restaurant preferences"
    >
      <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
        <Card className="h-fit p-2">
          {sections.map((s) => (
            <button
              key={s.key}
              onClick={() => setActive(s.key)}
              className={cx('flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition', active === s.key ? 'bg-brand-50 text-brand-700' : 'text-gray-500 hover:bg-gray-50')}
            >
              <s.icon className="h-4 w-4" /> {s.label}
            </button>
          ))}
          <button onClick={() => { logout(); navigate('/login') }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50">
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </Card>

        <Card className="p-6">
          {active === 'restaurant' && (
            <>
              <p className="text-lg font-bold text-ink-900">Restaurant profile</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Restaurant Name"><Input defaultValue={user?.restaurantName ?? 'Bella Vista'} /></Field>
                <Field label="Owner Name"><Input defaultValue={user?.name} /></Field>
                <Field label="Email"><Input defaultValue={user?.email} /></Field>
                <Field label="Phone"><Input defaultValue="(555) 012-3456" /></Field>
                <Field label="Cuisine"><Input defaultValue="Italian, Mexican" /></Field>
                <Field label="Seating Capacity"><Input type="number" defaultValue="60" /></Field>
              </div>
              <div className="mt-5"><Button>Save changes</Button></div>
            </>
          )}
          {active === 'notifications' && (
            <>
              <p className="text-lg font-bold text-ink-900">Notifications</p>
              <div className="mt-3 divide-y divide-gray-100">
                <Toggle label="New order alerts" on={toggles.orders} onChange={() => setToggles((t) => ({ ...t, orders: !t.orders }))} />
                <Toggle label="Marketing emails" on={toggles.marketing} onChange={() => setToggles((t) => ({ ...t, marketing: !t.marketing }))} />
                <Toggle label="Weekly performance summary" on={toggles.weekly} onChange={() => setToggles((t) => ({ ...t, weekly: !t.weekly }))} />
              </div>
            </>
          )}
          {active === 'billing' && (
            <>
              <p className="text-lg font-bold text-ink-900">Billing & Invoices</p>
              <div className="mt-4 rounded-2xl border border-gray-100 p-5">
                <p className="text-sm text-gray-400">Current plan</p>
                <p className="text-2xl font-extrabold text-ink-900">Pro · $49/mo</p>
                <p className="mt-1 text-sm text-gray-500">Next invoice on Jul 24, 2025</p>
                <Button className="mt-4" variant="outline">Manage subscription</Button>
              </div>
            </>
          )}
          {active === 'security' && (
            <>
              <p className="text-lg font-bold text-ink-900">Security & Login</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Current password"><Input type="password" placeholder="••••••••" /></Field>
                <Field label="New password"><Input type="password" placeholder="••••••••" /></Field>
              </div>
              <div className="mt-5"><Button>Update password</Button></div>
            </>
          )}
        </Card>
      </div>
    </DashboardLayout>
  )
}
