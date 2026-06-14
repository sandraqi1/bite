import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Zap,
  LineChart,
  UtensilsCrossed,
  QrCode,
  Users,
  ShieldCheck,
  Star,
  ChefHat,
  Store,
  HeartHandshake,
  ShoppingBag,
} from 'lucide-react'
import { Logo, Button, cx } from '../components/ui'
import { food } from '../data/seed'

const stats = [
  { value: '500+', label: 'Restaurants' },
  { value: '2,000+', label: 'Verified chefs' },
  { value: '1.2M', label: 'Orders served' },
  { value: '4.9/5', label: 'Owner rating' },
]

const features = [
  { icon: Zap, title: 'Live Order Tracking', desc: 'Watch orders flow from table to kitchen to delivered in real time.' },
  { icon: LineChart, title: 'Revenue Analytics', desc: 'Know your best sellers and peak hours to maximize profit.' },
  { icon: UtensilsCrossed, title: 'Menu Builder', desc: 'Craft a beautiful digital menu in minutes — no code needed.' },
  { icon: QrCode, title: 'QR & Digital Ordering', desc: 'Let guests browse, order, and pay from their own device.' },
  { icon: Users, title: 'Staff & Hiring', desc: 'Manage attendance and hire elite culinary talent on demand.' },
  { icon: ShieldCheck, title: 'Secure by Default', desc: '256-bit encryption, SSL secured, and SOC 2 compliant.' },
]

const roles = [
  { icon: Store, title: 'Restaurant Owners', desc: 'Onboard your venue, build menus, track orders & revenue, and manage staff.', to: '/signup', color: 'bg-brand-500' },
  { icon: ShoppingBag, title: 'Customers', desc: 'Browse digital menus, book a table, order food and save your favorites.', to: '/signup', color: 'bg-emerald-500' },
  { icon: ChefHat, title: 'Chefs', desc: 'Post your studies & experience, browse jobs, and get hired by top kitchens.', to: '/signup', color: 'bg-violet-500' },
  { icon: HeartHandshake, title: 'Staff', desc: 'Waiters, waitresses & hygiene teams stay in sync with kitchen chat.', to: '/signup', color: 'bg-sky-500' },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
          <Logo size="md" to={null} />
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-ink-700 hover:text-brand-600">Features</a>
            <a href="#roles" className="text-sm font-medium text-ink-700 hover:text-brand-600">For everyone</a>
            <a href="#how" className="text-sm font-medium text-ink-700 hover:text-brand-600">How it works</a>
            <a href="#testimonials" className="text-sm font-medium text-ink-700 hover:text-brand-600">Stories</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm font-semibold text-ink-700 hover:text-brand-600">
              Login
            </Link>
            <Link to="/signup">
              <Button size="md">
                Get started <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-amber-100/60 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-semibold text-brand-700">
              <span className="h-2 w-2 rounded-full bg-brand-500" /> Trusted by 500+ Restaurants
            </span>
            <h1 className="mt-6 text-5xl font-black leading-[1.05] tracking-tight text-ink-900 sm:text-6xl">
              The smarter way
              <br /> to run your{' '}
              <span className="text-brand-500">restaurant.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-gray-500">
              The culinary operating system for modern restaurants. Streamline menus, orders, staff,
              and revenue — all in one beautiful place.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/signup">
                <Button size="lg">
                  Start free — no card <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/app/menu">
                <Button size="lg" variant="outline">
                  View live demo menu
                </Button>
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-extrabold text-ink-900">{s.value}</p>
                  <p className="text-xs text-gray-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero visual */}
          <div className="relative">
            <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-soft">
              <img src={food('herorestaurant')} alt="Restaurant" className="h-64 w-full object-cover" />
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-extrabold text-ink-900">Bella Vista</p>
                    <p className="text-sm text-gray-400">Fine Dining · Italian</p>
                  </div>
                  <span className="rounded-xl bg-ink-900 px-3 py-1.5 text-sm font-bold text-white">
                    ★ 4.9
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { k: 'New', v: '5' },
                    { k: 'Cooking', v: '3' },
                    { k: 'Delivered', v: '24' },
                  ].map((c) => (
                    <div key={c.k} className="rounded-2xl border border-gray-100 bg-gray-50 p-3 text-center">
                      <p className="text-2xl font-extrabold text-ink-900">{c.v}</p>
                      <p className="text-xs text-gray-400">{c.k}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-gray-100 bg-white p-4 shadow-soft sm:block">
              <div className="flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-emerald-100 text-emerald-600">
                  <LineChart className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-900">+6.4% revenue</p>
                  <p className="text-xs text-gray-400">vs last month</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos / trust */}
      <section className="border-y border-gray-100 bg-gray-50/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-4 py-6 text-sm font-semibold text-gray-400 sm:px-6">
          <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-500" /> SSL Secured</span>
          <span>256-bit Encryption</span>
          <span>SOC 2 Compliant</span>
          <span>QR Ordering</span>
          <span>Real-time Analytics</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">
            Everything your kitchen needs
          </h2>
          <p className="mt-4 text-gray-500">
            From the first QR scan to the final analytics report, BiteMenu runs the whole show.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink-900">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="bg-gray-50/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">Built for everyone at the table</h2>
            <p className="mt-4 text-gray-500">One platform, tailored experiences for every role.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {roles.map((r) => (
              <Link
                key={r.title}
                to={r.to}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft"
              >
                <span className={cx('grid h-12 w-12 place-items-center rounded-2xl text-white', r.color)}>
                  <r.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{r.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{r.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Get started <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-ink-900 sm:text-4xl">Live in three steps</h2>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            { n: '1', t: 'Register your restaurant', d: 'Tell us about your venue, cuisine type, and opening hours.' },
            { n: '2', t: 'Build your digital menu', d: 'Add dishes, photos, and prices with our drag-and-drop builder.' },
            { n: '3', t: 'Start serving', d: 'Accept orders, track the kitchen, and watch revenue grow.' },
          ].map((s) => (
            <div key={s.n} className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-lg font-extrabold text-white">
                {s.n}
              </span>
              <h3 className="mt-4 text-lg font-bold text-ink-900">{s.t}</h3>
              <p className="mt-2 text-sm text-gray-500">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-ink-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Loved by restaurant owners worldwide</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              { n: 'Sofia Navarro', r: "Owner, Navarro's Kitchen Group", q: 'BiteMenu transformed how we manage our three locations. Real-time insights and seamless menu updates — it’s a game changer.' },
              { n: 'Liam Chen', r: 'Owner, Sakura Bistro', q: 'We launched our QR menu in an afternoon. Orders went up 22% in the first month.' },
              { n: 'Amara Okafor', r: 'GM, The Grand Meridian', q: 'Hiring chefs used to take weeks. Now we find verified talent in days.' },
            ].map((t) => (
              <div key={t.n} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <div className="flex gap-0.5 text-brand-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm text-white/80">“{t.q}”</p>
                <div className="mt-5">
                  <p className="text-sm font-bold">{t.n}</p>
                  <p className="text-xs text-white/50">{t.r}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-[32px] bg-brand-500 px-8 py-16 text-center text-white">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Ready to run a smarter restaurant?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/80">
            Join hundreds of restaurant owners. 14-day free trial, no credit card required.
          </p>
          <div className="mt-8 flex justify-center">
            <Link to="/signup">
              <Button size="lg" variant="dark">
                Create your account <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-4">
          <div>
            <Logo size="md" to={null} />
            <p className="mt-3 max-w-xs text-sm text-gray-500">
              The culinary operating system for modern restaurants. Finding and managing top talent
              made simple.
            </p>
          </div>
          {[
            { h: 'For Chefs', items: ['Create Profile', 'Browse Jobs', 'Chef Resources', 'Success Stories'] },
            { h: 'For Restaurants', items: ['Hire a Chef', 'Posting Pricing', 'Staffing Solutions', 'Enterprise'] },
            { h: 'Support', items: ['Help Center', 'Safety Policy', 'Contact Support', 'Trust & Safety'] },
          ].map((col) => (
            <div key={col.h}>
              <p className="text-sm font-bold uppercase tracking-wide text-ink-900">{col.h}</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-500">
                {col.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-brand-600">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-100 py-5 text-center text-sm text-gray-400">
          © 2026 BiteMenu. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
