import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, Lock, BadgeCheck } from 'lucide-react'
import { Logo, Avatar, Stars } from './ui'
import { food, avatar } from '../data/seed'

interface Highlight {
  title: string
  desc?: string
}

export function AuthLayout({
  badge,
  heading,
  highlight,
  sub,
  highlights,
  testimonial,
  topRight,
  children,
}: {
  badge: string
  heading: ReactNode
  highlight: string
  sub: string
  highlights?: Highlight[]
  testimonial?: { quote: string; name: string; role: string }
  topRight: ReactNode
  children: ReactNode
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden p-10 text-white lg:flex">
        <img src={food('authrestaurant')} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/80 to-ink-900/95" />
        <div className="relative">
          <Logo dark size="md" />
        </div>
        <div className="relative max-w-md">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-400" /> {badge}
          </span>
          <h2 className="mt-6 text-4xl font-black leading-tight">
            {heading} <span className="text-brand-400">{highlight}</span>
          </h2>
          <p className="mt-4 text-white/70">{sub}</p>
          {highlights && (
            <ul className="mt-6 space-y-4">
              {highlights.map((h) => (
                <li key={h.title} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-7 w-7 place-items-center rounded-lg bg-brand-500/90 text-white">
                    <BadgeCheck className="h-4 w-4" />
                  </span>
                  <span>
                    <span className="block font-semibold">{h.title}</span>
                    {h.desc && <span className="block text-sm text-white/60">{h.desc}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="relative">
          {testimonial ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
              <p className="text-sm text-white/80">“{testimonial.quote}”</p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar src={avatar(32)} alt={testimonial.name} size={40} />
                  <div>
                    <p className="text-sm font-bold">{testimonial.name}</p>
                    <p className="text-xs text-white/50">{testimonial.role}</p>
                  </div>
                </div>
                <Stars rating={5} />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <div className="flex -space-x-2">
                {[31, 12, 5, 16].map((i) => (
                  <Avatar key={i} src={avatar(i)} alt="" size={32} />
                ))}
              </div>
              <p className="text-sm">
                <Stars rating={5} className="block" />
                Loved by <span className="font-bold">500+ restaurant owners</span> worldwide
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Right form panel */}
      <div className="relative flex flex-col bg-white px-6 py-8 sm:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" className="lg:hidden">
            <Logo size="sm" to={null} />
          </Link>
          <div className="ml-auto text-sm text-gray-500">{topRight}</div>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-8">
          {children}
          <div className="mt-8 flex items-center justify-center gap-5 border-t border-gray-100 pt-5 text-xs text-gray-400">
            <span className="inline-flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> SSL Secured</span>
            <span className="inline-flex items-center gap-1"><Lock className="h-3.5 w-3.5 text-sky-500" /> 256-bit Encryption</span>
            <span className="inline-flex items-center gap-1"><BadgeCheck className="h-3.5 w-3.5 text-brand-500" /> SOC 2 Compliant</span>
          </div>
        </div>
      </div>
    </div>
  )
}
