import { Search, CheckCircle2, BriefcaseBusiness } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { TopNav } from '../../components/TopNav'
import { Button, Badge, Stars, Avatar } from '../../components/ui'
import { chefs, avatar } from '../../data/seed'
import { useApp } from '../../context/AppContext'

const chefLinks = [
  { to: '/chef', label: 'Find Chefs' },
  { to: '/chef/marketplace', label: 'Chef Marketplace' },
  { to: '/chef/profile', label: 'My Profile' },
  { to: '/chef/applications', label: 'Applications' },
]

const recentlyJoined = [
  { name: 'David Miller', role: 'Grill Specialist', when: 'Joined 2 days ago', img: avatar(15) },
  { name: 'Sarah Jennings', role: 'Farm-to-Table Expert', when: 'Joined 4 days ago', img: avatar(20) },
  { name: 'Michael Chen', role: 'Modern Cantonese', when: 'Joined 1 week ago', img: avatar(8) },
]

export default function Discover() {
  const { notify } = useApp()
  const navigate = useNavigate()
  const top = chefs.slice(0, 4)

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav
        links={chefLinks}
        cta={<Button size="sm" onClick={() => navigate('/chef/profile')}>Post a Job</Button>}
      />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-black tracking-tight text-ink-900">Discover Staff Available</h1>
        <p className="mt-1 text-gray-500">Connect with elite culinary talent for your restaurant&apos;s next chapter.</p>

        <div className="mt-5 flex flex-wrap items-center gap-3 rounded-2xl border border-gray-100 bg-white p-2 shadow-card">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input placeholder="Search chefs, specialties, or cuisines..." className="w-full rounded-xl py-2.5 pl-9 pr-3 text-sm outline-none" />
          </div>
          <span className="hidden text-sm text-gray-500 md:inline">Cuisine</span>
          <span className="hidden text-sm text-gray-500 md:inline">Experience</span>
          <span className="hidden text-sm text-gray-500 md:inline">Availability</span>
          <Button variant="dark">Search</Button>
        </div>

        {/* Top rated */}
        <div className="mt-8 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-ink-900">Top Rated Chefs</h2>
            <p className="text-sm text-gray-400">Our most recommended culinary professionals this month.</p>
          </div>
          <Link to="/chef/marketplace" className="text-sm font-semibold text-brand-600">View all top rated</Link>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {top.map((c) => (
            <div key={c.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
              <div className="relative">
                <img src={c.image} alt={c.name} className="h-44 w-full object-cover" />
                <span className="absolute left-3 top-3">
                  <Badge color={c.availability === 'Available Now' ? 'green' : 'amber'}>● {c.availability}</Badge>
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-ink-900">{c.name}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-600"><Stars rating={c.rating} className="text-brand-500" /></span>
                </div>
                <p className="text-xs text-gray-500">{c.title} · {c.specialty}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.tags.map((t) => <Badge key={t} color="gray">{t}</Badge>)}
                </div>
                <Button
                  className="mt-4 w-full"
                  onClick={() => notify({ title: 'Hire request sent', body: `You requested to hire ${c.name}.`, kind: 'hire' })}
                >
                  Hire Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Recently joined */}
        <div className="mt-10 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-ink-900">Recently Joined</h2>
            <p className="text-sm text-gray-400">New talent fresh to the BiteMenu platform.</p>
          </div>
          <Link to="/chef/marketplace" className="text-sm font-semibold text-brand-600">Explore new talent</Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {recentlyJoined.map((r) => (
            <div key={r.name} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-card">
              <Avatar src={r.img} alt={r.name} size={44} />
              <div className="flex-1">
                <p className="font-bold text-ink-900">{r.name}</p>
                <p className="text-xs text-gray-400">{r.role}</p>
                <p className="text-xs font-medium text-emerald-600">{r.when}</p>
              </div>
              <CheckCircle2 className="h-6 w-6 text-emerald-500" />
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink-900 px-8 py-8 text-white">
          <div>
            <h3 className="text-2xl font-black">Are you a chef?</h3>
            <p className="text-white/60">Build your profile, showcase your experience, and get hired.</p>
          </div>
          <Link to="/chef/profile"><Button><BriefcaseBusiness className="h-4 w-4" /> Create your chef profile</Button></Link>
        </div>
      </div>
    </div>
  )
}
