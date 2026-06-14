import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

// eslint-disable-next-line react-refresh/only-export-components
export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function Logo({
  dark = false,
  size = 'md',
  to = '/',
}: {
  dark?: boolean
  size?: 'sm' | 'md' | 'lg'
  to?: string | null
}) {
  const dim = size === 'lg' ? 'h-10 w-10' : size === 'sm' ? 'h-7 w-7' : 'h-9 w-9'
  const text = size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-base' : 'text-lg'
  const inner = (
    <span className="flex items-center gap-2">
      <span className={cx('grid place-items-center rounded-xl bg-brand-500 text-white', dim)}>
        <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="currentColor">
          <path d="M7 2a1 1 0 0 1 1 1v6a1 1 0 0 0 2 0V3a1 1 0 1 1 2 0v6a3 3 0 0 1-2 2.83V21a1 1 0 1 1-2 0v-9.17A3 3 0 0 1 6 9V3a1 1 0 0 1 1-1Zm10 0a1 1 0 0 1 1 1v18a1 1 0 1 1-2 0v-7c-1.66 0-3-1.79-3-4s1.34-7 3-8a1 1 0 0 1 1 1Z" />
        </svg>
      </span>
      <span className={cx('font-extrabold tracking-tight', text)}>
        <span className={dark ? 'text-white' : 'text-ink-900'}>Bite</span>
        <span className="text-brand-500">Menu</span>
      </span>
    </span>
  )
  if (to === null) return inner
  return (
    <Link to={to} className="inline-flex">
      {inner}
    </Link>
  )
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark' | 'danger' | 'success' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 disabled:opacity-50 disabled:cursor-not-allowed'
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2.5 text-sm',
    lg: 'px-5 py-3 text-base',
  }
  const variants = {
    primary: 'bg-brand-500 text-white hover:bg-brand-600 shadow-sm',
    secondary: 'bg-brand-50 text-brand-700 hover:bg-brand-100',
    ghost: 'text-ink-700 hover:bg-black/5',
    dark: 'bg-ink-900 text-white hover:bg-ink-800',
    danger: 'bg-rose-50 text-rose-600 hover:bg-rose-100',
    success: 'bg-emerald-500 text-white hover:bg-emerald-600',
    outline: 'border border-gray-200 bg-white text-ink-800 hover:bg-gray-50',
  }
  return (
    <button className={cx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </button>
  )
}

export function Card({
  children,
  className,
  ...rest
}: { children: ReactNode; className?: string } & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cx('rounded-2xl border border-gray-100 bg-white shadow-card', className)}
      {...rest}
    >
      {children}
    </div>
  )
}

export function Badge({
  children,
  color = 'gray',
  className,
}: {
  children: ReactNode
  color?: 'gray' | 'amber' | 'green' | 'red' | 'blue' | 'purple'
  className?: string
}) {
  const map = {
    gray: 'bg-gray-100 text-gray-600',
    amber: 'bg-brand-100 text-brand-700',
    green: 'bg-emerald-100 text-emerald-700',
    red: 'bg-rose-100 text-rose-600',
    blue: 'bg-sky-100 text-sky-700',
    purple: 'bg-violet-100 text-violet-700',
  }
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
        map[color],
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Field({
  label,
  hint,
  required,
  children,
}: {
  label: string
  hint?: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink-800">
        {label} {required && <span className="text-brand-500">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-gray-400">{hint}</span>}
    </label>
  )
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cx(
        'w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-2.5 text-sm text-ink-900 placeholder:text-gray-400 outline-none transition focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100',
        className,
      )}
      {...rest}
    />
  )
}

export function Avatar({ src, alt, size = 36 }: { src: string; alt: string; size?: number }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className="rounded-full object-cover ring-2 ring-white"
      style={{ width: size, height: size }}
    />
  )
}

export function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-0.5 text-brand-500', className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="h-3.5 w-3.5"
          fill={i < Math.round(rating) ? 'currentColor' : 'none'}
          stroke="currentColor"
        >
          <path
            strokeWidth="1.5"
            d="m10 2 2.4 4.9 5.4.8-3.9 3.8.9 5.4L10 15.3 5.2 17.7l.9-5.4L2.2 8.5l5.4-.8L10 2Z"
          />
        </svg>
      ))}
    </span>
  )
}
