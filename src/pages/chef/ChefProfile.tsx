import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GraduationCap, BriefcaseBusiness, Sparkles, Save, MapPin, BadgeCheck } from 'lucide-react'
import { TopNav } from '../../components/TopNav'
import { Button, Field, Input, Badge, Avatar, Stars, cx } from '../../components/ui'
import { useApp } from '../../context/AppContext'
import type { ChefProfileData } from '../../types'

const chefLinks = [
  { to: '/chef', label: 'Find Chefs' },
  { to: '/chef/marketplace', label: 'Chef Marketplace' },
  { to: '/chef/profile', label: 'My Profile' },
  { to: '/chef/applications', label: 'Applications' },
]

const empty: ChefProfileData = {
  headline: '',
  bio: '',
  job: '',
  studies: '',
  experienceYears: '',
  specialties: '',
  available: true,
}

export default function ChefProfile() {
  const { user, chefProfile, setChefProfile, notify } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState<ChefProfileData>(chefProfile ?? empty)
  const [saved, setSaved] = useState(false)

  const set = <K extends keyof ChefProfileData>(k: K, v: ChefProfileData[K]) =>
    setForm((f) => ({ ...f, [k]: v }))

  const save = (e: React.FormEvent) => {
    e.preventDefault()
    setChefProfile(form)
    setSaved(true)
    notify({ title: 'Profile published', body: 'Your chef profile is now visible to restaurants.', kind: 'system' })
    setTimeout(() => setSaved(false), 2500)
  }

  const specs = form.specialties.split(',').map((s) => s.trim()).filter(Boolean)

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav links={chefLinks} />
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h1 className="text-3xl font-black tracking-tight text-ink-900">Build your chef profile</h1>
        <p className="mt-1 text-gray-500">Post your job, studies, and experience so restaurants can find and hire you.</p>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Form */}
          <form onSubmit={save} className="space-y-6">
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
              <p className="flex items-center gap-2 font-bold text-ink-900"><BriefcaseBusiness className="h-5 w-5 text-brand-500" /> Job & headline</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Professional headline" required>
                  <Input value={form.headline} onChange={(e) => set('headline', e.target.value)} placeholder="e.g. Executive Chef · French Fusion" />
                </Field>
                <Field label="Current / desired position" required>
                  <Input value={form.job} onChange={(e) => set('job', e.target.value)} placeholder="e.g. Head Chef, Sous Chef" />
                </Field>
              </div>
              <Field label="Short bio">
                <textarea
                  value={form.bio}
                  onChange={(e) => set('bio', e.target.value)}
                  rows={3}
                  placeholder="Tell restaurants about your cooking philosophy and style..."
                  className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-4 py-2.5 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100"
                />
              </Field>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
              <p className="flex items-center gap-2 font-bold text-ink-900"><GraduationCap className="h-5 w-5 text-brand-500" /> Studies & experience</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Studies / culinary education" required>
                  <Input value={form.studies} onChange={(e) => set('studies', e.target.value)} placeholder="e.g. Le Cordon Bleu, Paris" />
                </Field>
                <Field label="Years of experience" required>
                  <Input value={form.experienceYears} onChange={(e) => set('experienceYears', e.target.value)} placeholder="e.g. 12" type="number" />
                </Field>
              </div>
              <Field label="Specialties (comma separated)">
                <Input value={form.specialties} onChange={(e) => set('specialties', e.target.value)} placeholder="e.g. French, Seafood, Grill" />
              </Field>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-card">
              <p className="flex items-center gap-2 font-bold text-ink-900"><Sparkles className="h-5 w-5 text-brand-500" /> Availability</p>
              <label className="mt-3 flex items-center justify-between">
                <span className="text-sm text-ink-800">Available for hire now</span>
                <button type="button" onClick={() => set('available', !form.available)} className={cx('relative h-6 w-11 rounded-full transition', form.available ? 'bg-brand-500' : 'bg-gray-200')}>
                  <span className={cx('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition', form.available ? 'left-[22px]' : 'left-0.5')} />
                </button>
              </label>
            </section>

            <div className="flex items-center gap-3">
              <Button type="submit" size="lg"><Save className="h-4 w-4" /> Publish profile</Button>
              <Button type="button" size="lg" variant="outline" onClick={() => navigate('/chef/applications')}>View applications</Button>
              {saved && <span className="text-sm font-semibold text-emerald-600">Saved ✓</span>}
            </div>
          </form>

          {/* Live preview */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">Live preview</p>
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
              <div className="h-24 bg-gradient-to-r from-brand-500 to-amber-400" />
              <div className="px-5 pb-5">
                <div className="-mt-10 flex items-end gap-3">
                  <Avatar src={user?.avatar ?? ''} alt={user?.name ?? ''} size={72} />
                  {form.available && <Badge color="green" className="mb-2">● Available Now</Badge>}
                </div>
                <p className="mt-3 flex items-center gap-1 text-lg font-bold text-ink-900">
                  {user?.name} <BadgeCheck className="h-4 w-4 text-sky-500" />
                </p>
                <p className="text-sm text-gray-500">{form.headline || 'Your headline appears here'}</p>
                <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                  <Stars rating={4.8} /> 4.8 · <MapPin className="h-3.5 w-3.5" /> {user?.location ?? 'San Francisco'}
                </div>
                {form.bio && <p className="mt-3 text-sm text-gray-600">{form.bio}</p>}
                <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-gray-50 p-3">
                    <dt className="text-xs text-gray-400">Experience</dt>
                    <dd className="font-bold text-ink-900">{form.experienceYears || '—'} yrs</dd>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-3">
                    <dt className="text-xs text-gray-400">Position</dt>
                    <dd className="font-bold text-ink-900">{form.job || '—'}</dd>
                  </div>
                </dl>
                {form.studies && (
                  <p className="mt-3 flex items-center gap-2 text-sm text-gray-600"><GraduationCap className="h-4 w-4 text-brand-500" /> {form.studies}</p>
                )}
                {specs.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {specs.map((s) => <Badge key={s} color="amber">{s}</Badge>)}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
