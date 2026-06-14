import { useState } from 'react'
import { Search, MapPin, BadgeCheck, ChevronLeft, ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { TopNav } from '../../components/TopNav'
import { Button, Badge, Stars, cx } from '../../components/ui'
import { chefs } from '../../data/seed'
import { useApp } from '../../context/AppContext'

const chefLinks = [
  { to: '/chef', label: 'Find Chefs' },
  { to: '/chef/marketplace', label: 'Chef Marketplace' },
  { to: '/chef/profile', label: 'My Profile' },
  { to: '/chef/applications', label: 'Applications' },
]

const specialties = ['Italian Cuisine', 'Pastry & Baking', 'Sushi & Japanese', 'French Fine Dining', 'Plant-Based / Vegan']
const levels = ['Executive Chef (10+ yrs)', 'Sous Chef (5-10 yrs)', 'Line Cook (2-5 yrs)']
const availabilities = ['Full-time', 'Contract / Event', 'Immediate Start']

function Check({ label, on, onClick, radio }: { label: string; on: boolean; onClick: () => void; radio?: boolean }) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-2.5 py-1.5 text-left text-sm text-gray-600">
      <span className={cx('grid h-4 w-4 place-items-center border', radio ? 'rounded-full' : 'rounded', on ? 'border-brand-500 bg-brand-500 text-white' : 'border-gray-300')}>
        {on && !radio && <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2"><path d="m2 6 3 3 5-6" /></svg>}
        {on && radio && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      </span>
      {label}
    </button>
  )
}

export default function Marketplace() {
  const { notify } = useApp()
  const navigate = useNavigate()
  const [spec, setSpec] = useState<string[]>(['Italian Cuisine', 'French Fine Dining'])
  const [level, setLevel] = useState('Sous Chef (5-10 yrs)')
  const [avail, setAvail] = useState<string[]>(['Contract / Event'])
  const [q, setQ] = useState('')

  const list = chefs.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()))

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav links={chefLinks} cta={<Badge color="amber">Pro Plan</Badge>} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-black tracking-tight text-ink-900">Find your next culinary master</h1>
        <p className="mt-1 text-gray-500">Browse 2,000+ certified professional chefs available for hire or consultation.</p>

        <div className="mt-5 flex gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, cuisine, or specialty..." className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-9 pr-3 text-sm shadow-card outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
          </div>
          <Button size="lg">Search Chefs</Button>
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-[260px_1fr]">
          {/* Filters */}
          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <p className="font-bold text-ink-900">Filters</p>
              <button onClick={() => { setSpec([]); setAvail([]) }} className="text-xs font-semibold text-brand-600">Clear all</button>
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-400">Specialty</p>
            {specialties.map((s) => (
              <Check key={s} label={s} on={spec.includes(s)} onClick={() => setSpec((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s])} />
            ))}
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-400">Experience Level</p>
            {levels.map((l) => (
              <Check key={l} label={l} radio on={level === l} onClick={() => setLevel(l)} />
            ))}
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-400">Availability</p>
            {availabilities.map((a) => (
              <Check key={a} label={a} on={avail.includes(a)} onClick={() => setAvail((p) => p.includes(a) ? p.filter((x) => x !== a) : [...p, a])} />
            ))}
            <Button variant="dark" className="mt-5 w-full">Apply Filters</Button>
          </aside>

          {/* Results */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">Showing <span className="font-bold text-ink-900">{list.length}</span> verified chefs</p>
              <p className="text-sm text-gray-500">Sort by: <span className="font-bold text-ink-900">Highest Rated</span></p>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((c) => (
                <div key={c.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
                  <div className="relative">
                    <img src={c.image} alt={c.name} className="h-44 w-full object-cover" />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-xs font-bold text-ink-900 shadow"><Stars rating={c.rating} /> {c.rating}</span>
                  </div>
                  <div className="p-4">
                    <p className="flex items-center gap-1 font-bold text-ink-900">{c.name} {c.verified && <BadgeCheck className="h-4 w-4 text-sky-500" />}</p>
                    <p className="text-xs text-gray-400">{c.experience}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {c.tags.map((t) => <Badge key={t} color="amber">{t}</Badge>)}
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 text-sm text-gray-400"><MapPin className="h-3.5 w-3.5" /> {c.location}</span>
                      <Button size="sm" onClick={() => notify({ title: 'Hire request sent', body: `You requested to hire ${c.name}.`, kind: 'hire' })}>Hire Now</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-center gap-1">
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /></button>
              {[1, 2, 3].map((p) => (
                <button key={p} className={cx('grid h-9 w-9 place-items-center rounded-lg', p === 1 ? 'bg-brand-500 text-white' : 'border border-gray-200 bg-white hover:bg-gray-50')}>{p}</button>
              ))}
              <span className="px-1 text-gray-400">…</span>
              <button className="grid h-9 w-9 place-items-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50">12</button>
              <button onClick={() => navigate('/chef/profile')} className="grid h-9 w-9 place-items-center rounded-lg border border-gray-200 bg-white hover:bg-gray-50"><ChevronRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
