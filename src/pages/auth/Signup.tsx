import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Mail, Store, User as UserIcon, ChefHat, ShoppingBag, HeartHandshake, ShieldCheck } from 'lucide-react'
import { AuthLayout } from '../../components/AuthLayout'
import { Button, Field, Input, cx } from '../../components/ui'
import { useApp } from '../../context/AppContext'
import { roleHome } from '../../lib/roles'
import type { Role, StaffKind } from '../../types'

const roleCards: { role: Role; label: string; desc: string; icon: typeof Store }[] = [
  { role: 'owner', label: 'Restaurant Owner', desc: 'Run your venue & menu', icon: Store },
  { role: 'customer', label: 'Customer', desc: 'Order & book a table', icon: ShoppingBag },
  { role: 'chef', label: 'Chef', desc: 'Get hired by kitchens', icon: ChefHat },
  { role: 'staff', label: 'Staff', desc: 'Waiter / hygiene team', icon: HeartHandshake },
  { role: 'admin', label: 'Platform Admin', desc: 'Oversee the platform', icon: ShieldCheck },
]

const staffKinds: { value: StaffKind; label: string }[] = [
  { value: 'waiter', label: 'Waiter' },
  { value: 'waitress', label: 'Waitress' },
  { value: 'hygiene', label: 'Hygiene & Cleaning' },
]

function strength(pw: string) {
  let score = 0
  if (pw.length >= 6) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^A-Za-z0-9]/.test(pw)) score++
  return score
}

export default function Signup() {
  const { signup } = useApp()
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('owner')
  const [staffKind, setStaffKind] = useState<StaffKind>('waiter')
  const [restaurantName, setRestaurantName] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [agree, setAgree] = useState(false)

  const score = useMemo(() => strength(password), [password])
  const strengthLabel = ['Too short', 'Weak', 'Fair', 'Good', 'Strong'][score]

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    signup({
      name: name || (role === 'owner' ? 'Alex Renard' : 'New User'),
      email: email || `${role}@bitemenu.app`,
      role,
      staffKind: role === 'staff' ? staffKind : undefined,
      restaurantName: role === 'owner' ? restaurantName || 'Bella Vista' : undefined,
    })
    navigate(role === 'owner' ? '/onboarding' : roleHome[role])
  }

  return (
    <AuthLayout
      badge="14-Day Free Trial — No Credit Card"
      heading={<>Start your journey to a smarter</>}
      highlight="restaurant."
      sub="Set up your digital menu, track orders in real time, and grow your revenue — all from one beautiful dashboard."
      highlights={[
        { title: 'Get started in minutes', desc: 'No technical knowledge needed. Upload your menu and go live instantly.' },
        { title: 'QR menus & digital ordering', desc: 'Let guests browse, order, and pay from their own device.' },
        { title: 'Real-time analytics', desc: 'Know your best sellers and peak hours to maximize profit.' },
      ]}
      topRight={
        <span>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-600">Login</Link>
        </span>
      }
    >
      <h1 className="text-3xl font-black tracking-tight text-ink-900">Create your account</h1>
      <p className="mt-2 text-gray-500">Join the BiteMenu family today.</p>

      <form onSubmit={submit} className="mt-6 space-y-5">
        <Field label="I am a" required>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {roleCards.map((c) => (
              <button
                type="button"
                key={c.role}
                onClick={() => setRole(c.role)}
                className={cx(
                  'flex flex-col items-start gap-1 rounded-xl border p-3 text-left transition',
                  role === c.role
                    ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-200'
                    : 'border-gray-200 hover:bg-gray-50',
                )}
              >
                <c.icon className={cx('h-5 w-5', role === c.role ? 'text-brand-600' : 'text-gray-400')} />
                <span className="text-sm font-bold text-ink-900">{c.label}</span>
                <span className="text-[11px] text-gray-400">{c.desc}</span>
              </button>
            ))}
          </div>
        </Field>

        {role === 'staff' && (
          <Field label="Staff role" required>
            <div className="flex flex-wrap gap-2">
              {staffKinds.map((k) => (
                <button
                  type="button"
                  key={k.value}
                  onClick={() => setStaffKind(k.value)}
                  className={cx(
                    'rounded-xl border px-3 py-1.5 text-sm font-semibold transition',
                    staffKind === k.value
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-gray-200 text-gray-500 hover:bg-gray-50',
                  )}
                >
                  {k.label}
                </button>
              ))}
            </div>
          </Field>
        )}

        {role === 'owner' ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Restaurant Name" required>
              <div className="relative">
                <Store className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                  placeholder="e.g. Casa Bella"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
                />
              </div>
            </Field>
            <Field label="Owner Name" required>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
                />
              </div>
            </Field>
          </div>
        ) : (
          <Field label="Full Name" required>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
          </Field>
        )}

        <Field label="Email Address" required>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@restaurant.com"
              className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </Field>

        <div>
          <span className="mb-1.5 block text-sm font-semibold text-ink-800">Password <span className="text-brand-500">*</span></span>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a strong password"
              className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 px-4 pr-10 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          <div className="mt-2 flex gap-1.5">
            {Array.from({ length: 4 }).map((_, i) => (
              <span
                key={i}
                className={cx(
                  'h-1.5 flex-1 rounded-full',
                  i < score ? (score <= 2 ? 'bg-brand-400' : 'bg-emerald-500') : 'bg-gray-200',
                )}
              />
            ))}
          </div>
          {password && (
            <p className="mt-1 text-xs text-gray-400">
              Password strength: <span className="font-semibold text-ink-700">{strengthLabel}</span>
            </p>
          )}
        </div>

        <label className="flex items-start gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-400"
          />
          <span>
            I agree to BiteMenu&apos;s <span className="font-semibold text-brand-600">Terms of Service</span> and{' '}
            <span className="font-semibold text-brand-600">Privacy Policy</span>
          </span>
        </label>

        <Button type="submit" size="lg" className="w-full" disabled={!agree}>
          Create Account <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-gray-500">
        Already have an account? <Link to="/login" className="font-bold text-ink-900">Login →</Link>
      </p>
    </AuthLayout>
  )
}
