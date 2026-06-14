import { useState } from 'react'
import { PartyPopper, MapPin, Clock, BriefcaseBusiness, CheckCircle2, Hourglass, XCircle } from 'lucide-react'
import { TopNav } from '../../components/TopNav'
import { Button, Badge, Card, cx } from '../../components/ui'
import { jobs } from '../../data/seed'
import { useApp } from '../../context/AppContext'
import { uid } from '../../lib/uid'
import type { ChefApplication } from '../../types'

const chefLinks = [
  { to: '/chef', label: 'Find Chefs' },
  { to: '/chef/marketplace', label: 'Chef Marketplace' },
  { to: '/chef/profile', label: 'My Profile' },
  { to: '/chef/applications', label: 'Applications' },
]

const seedApps: ChefApplication[] = [
  { id: 'a1', jobTitle: 'Executive Chef', restaurant: 'Bella Vista', appliedOn: 'Jun 18, 2025', status: 'Hired' },
  { id: 'a2', jobTitle: 'Pastry Chef', restaurant: "Navarro's Kitchen", appliedOn: 'Jun 20, 2025', status: 'Under Review' },
  { id: 'a3', jobTitle: 'Line Cook', restaurant: 'The Rusty Anchor', appliedOn: 'Jun 21, 2025', status: 'Rejected' },
]

const statusMeta = {
  Hired: { color: 'green' as const, icon: CheckCircle2 },
  'Under Review': { color: 'amber' as const, icon: Hourglass },
  Rejected: { color: 'red' as const, icon: XCircle },
}

export default function Applications() {
  const { notify } = useApp()
  const [apps, setApps] = useState<ChefApplication[]>(seedApps)
  const [applied, setApplied] = useState<string[]>([])

  const hired = apps.filter((a) => a.status === 'Hired')

  const apply = (jobTitle: string, restaurant: string) => {
    const id = uid('a_')
    setApps((p) => [{ id, jobTitle, restaurant, appliedOn: 'Today', status: 'Under Review' }, ...p])
    setApplied((p) => [...p, jobTitle + restaurant])
    notify({ title: 'Application sent', body: `You applied for ${jobTitle} at ${restaurant}.`, kind: 'hire' })
    // Simulate a hiring decision after review
    setTimeout(() => {
      setApps((p) => p.map((a) => (a.id === id ? { ...a, status: 'Hired' } : a)))
      notify({ title: '🎉 You got hired!', body: `${restaurant} hired you as ${jobTitle}. Congratulations!`, kind: 'hire' })
    }, 4000)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav links={chefLinks} />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        {/* Hired result banner */}
        {hired.length > 0 && (
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-500 to-emerald-600 p-6 text-white">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20"><PartyPopper className="h-7 w-7" /></span>
              <div>
                <p className="text-2xl font-black">You&apos;ve been hired!</p>
                <p className="text-white/85">
                  Congratulations — {hired[0].restaurant} hired you as {hired[0].jobTitle}.
                  {hired.length > 1 && ` (+${hired.length - 1} more offer${hired.length - 1 > 1 ? 's' : ''})`}
                </p>
              </div>
            </div>
            <div className="mt-4 flex gap-3">
              <Button variant="dark" onClick={() => notify({ title: 'Offer accepted', body: `You accepted the role at ${hired[0].restaurant}.`, kind: 'hire' })}>Accept offer</Button>
              <Button variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">View contract</Button>
            </div>
          </div>
        )}

        <h1 className="mt-8 text-2xl font-extrabold text-ink-900">My Applications</h1>
        <p className="text-sm text-gray-400">Track the status of jobs you&apos;ve applied to.</p>
        <div className="mt-4 space-y-3">
          {apps.map((a) => {
            const meta = statusMeta[a.status]
            return (
              <Card key={a.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <span className={cx('grid h-10 w-10 place-items-center rounded-xl', a.status === 'Hired' ? 'bg-emerald-100 text-emerald-600' : a.status === 'Rejected' ? 'bg-rose-100 text-rose-500' : 'bg-brand-100 text-brand-600')}>
                    <meta.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-bold text-ink-900">{a.jobTitle}</p>
                    <p className="text-xs text-gray-400">{a.restaurant} · Applied {a.appliedOn}</p>
                  </div>
                </div>
                <Badge color={meta.color}>{a.status}</Badge>
              </Card>
            )
          })}
        </div>

        <h2 className="mt-10 text-2xl font-extrabold text-ink-900">Open positions</h2>
        <p className="text-sm text-gray-400">Apply and get a hiring decision.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {jobs.map((j) => {
            const did = applied.includes(j.title + j.restaurant)
            return (
              <Card key={j.id} className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-ink-900">{j.title}</p>
                    <p className="text-sm text-gray-500">{j.restaurant}</p>
                  </div>
                  <Badge color="amber">{j.type}</Badge>
                </div>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-gray-400">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {j.location}</span>
                  <span className="inline-flex items-center gap-1"><BriefcaseBusiness className="h-3.5 w-3.5" /> {j.pay}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {j.posted}</span>
                </div>
                <Button className="mt-4 w-full" disabled={did} onClick={() => apply(j.title, j.restaurant)}>
                  {did ? 'Applied ✓' : 'Apply now'}
                </Button>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
