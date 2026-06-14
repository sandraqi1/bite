import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Mail, Lock } from 'lucide-react'
import { AuthLayout } from '../../components/AuthLayout'
import { Button, Field, cx } from '../../components/ui'
import { useApp } from '../../context/AppContext'
import { roleHome, roleLabel } from '../../lib/roles'
import type { Role } from '../../types'

const roles: Role[] = ['owner', 'customer', 'chef', 'staff', 'admin']

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-4 w-4">
    <path fill="#EA4335" d="M12 10.2v3.9h5.5a4.7 4.7 0 0 1-2 3.1l3.2 2.5c1.9-1.7 3-4.3 3-7.4 0-.7-.1-1.4-.2-2.1H12Z" />
    <path fill="#34A853" d="M6.6 14.3 5.9 14l-2.6 2c1.6 3.2 5 5.4 8.7 5.4 2.6 0 4.9-.9 6.5-2.4l-3.2-2.5c-.9.6-2 1-3.3 1a5.7 5.7 0 0 1-5.4-3.9Z" />
    <path fill="#4A90D9" d="M3.3 7.9A8.9 8.9 0 0 0 2.4 12c0 1.4.3 2.8.9 4.1l2.6-2 .7-.2A5.7 5.7 0 0 1 6.3 12c0-.6.1-1.3.3-1.9L3.3 7.9Z" />
    <path fill="#FBBC05" d="M12 6.4c1.5 0 2.8.5 3.8 1.5l2.8-2.8A9.1 9.1 0 0 0 12 2.6 9.1 9.1 0 0 0 3.3 7.9l3.3 2.2A5.7 5.7 0 0 1 12 6.4Z" />
  </svg>
)

export default function Login() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('owner')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    login(email || `${role}@bitemenu.app`, role)
    navigate(roleHome[role])
  }

  return (
    <AuthLayout
      badge="Trusted by 500+ Restaurants"
      heading={
        <>
          The smarter way to run your
        </>
      }
      highlight="restaurant."
      sub="Join hundreds of restaurant owners streamlining menus, orders, and revenue — all in one place."
      testimonial={{
        quote:
          'BiteMenu transformed how we manage our three locations. Real-time insights and seamless menu updates — it’s a game changer.',
        name: 'Sofia Navarro',
        role: "Owner, Navarro's Kitchen Group",
      }}
      topRight={
        <span>
          Don&apos;t have an account?{' '}
          <Link to="/signup" className="font-semibold text-brand-600">Register</Link>
        </span>
      }
    >
      <h1 className="text-3xl font-black tracking-tight text-ink-900">Welcome back</h1>
      <p className="mt-2 text-gray-500">Login to your account to continue.</p>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-ink-800 hover:bg-gray-50">
          <GoogleIcon /> Google
        </button>
        <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-sm font-semibold text-ink-800 hover:bg-gray-50">
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M16.4 12.9c0-2 1.6-3 1.7-3-1-1.4-2.4-1.6-2.9-1.6-1.2-.1-2.4.7-3 .7s-1.6-.7-2.6-.7c-1.3 0-2.6.8-3.3 2-1.4 2.5-.4 6.1 1 8.1.7 1 1.5 2 2.5 2 1 0 1.4-.6 2.6-.6s1.5.6 2.6.6c1.1 0 1.8-1 2.5-2 .8-1.1 1.1-2.2 1.1-2.3 0 0-2.1-.8-2.1-3.2Zm-2-5.9c.5-.7.9-1.6.8-2.5-.8 0-1.7.5-2.3 1.2-.5.6-.9 1.5-.8 2.4.9.1 1.7-.4 2.3-1.1Z"/></svg>
          Apple
        </button>
      </div>

      <div className="my-5 flex items-center gap-3 text-xs text-gray-400">
        <span className="h-px flex-1 bg-gray-200" /> or continue with email <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={submit} className="space-y-4">
        <Field label="Log in as">
          <div className="flex flex-wrap gap-2">
            {roles.map((r) => (
              <button
                type="button"
                key={r}
                onClick={() => setRole(r)}
                className={cx(
                  'rounded-xl border px-3 py-1.5 text-sm font-semibold transition',
                  role === r
                    ? 'border-brand-500 bg-brand-50 text-brand-700'
                    : 'border-gray-200 text-gray-500 hover:bg-gray-50',
                )}
              >
                {roleLabel[r]}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Email address">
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
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-ink-800">Password</span>
            <button type="button" className="text-sm font-semibold text-brand-600">Forgot password?</button>
          </div>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-10 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-brand-500 focus:ring-brand-400" />
          Remember me for 30 days
        </label>

        <Button type="submit" size="lg" className="w-full">
          Login to BiteMenu <ArrowRight className="h-4 w-4" />
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-gray-500">
        Don&apos;t have an account?{' '}
        <Link to="/signup" className="font-bold text-ink-900">Register your Restaurant →</Link>
      </p>
    </AuthLayout>
  )
}
