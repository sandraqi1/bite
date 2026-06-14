import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CircleHelp,
  Store,
  Phone,
  MapPin,
  Globe,
  Clock,
  Plus,
  Trash2,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react'
import { Logo, Button, Field, Input, Badge, cx } from '../../components/ui'
import { useApp } from '../../context/AppContext'

const steps = [
  { n: 1, title: 'Restaurant Info', desc: 'Basic details about your venue' },
  { n: 2, title: 'Type & Timings', desc: 'Cuisine type & opening hours' },
  { n: 3, title: 'Create Menu', desc: 'Build your digital menu' },
]

const cuisines = ['Italian', 'Mexican', 'Fast Food', 'Asian', 'American', 'Seafood', 'Vegetarian', 'Desserts', 'Cafe & Coffee', 'Middle Eastern']
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

interface Dish {
  name: string
  price: string
  category: string
}

export default function Onboarding() {
  const { setHasOnboarded, user, notify } = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(['Italian', 'Mexican'])
  const [hours, setHours] = useState(
    days.map((d, i) => ({ day: d, open: i === 6 ? '' : '09:00 AM', close: i === 6 ? '' : '10:00 PM', enabled: i !== 6 })),
  )
  const [dishes, setDishes] = useState<Dish[]>([
    { name: 'Margherita Pizza', price: '18', category: 'Main Course' },
  ])
  const [draft, setDraft] = useState<Dish>({ name: '', price: '', category: 'Appetizers' })

  const finish = () => {
    setHasOnboarded(true)
    notify({ title: 'Restaurant is live!', body: `${user?.restaurantName ?? 'Your restaurant'} setup is complete.`, kind: 'system' })
    navigate('/dashboard/orders')
  }

  return (
    <div className="flex min-h-screen bg-ink-900">
      {/* Sidebar */}
      <aside className="hidden w-80 flex-col justify-between p-8 text-white lg:flex">
        <div>
          <Logo dark size="md" to="/" />
          <ol className="mt-12 space-y-2">
            {steps.map((s) => {
              const done = s.n < step
              const active = s.n === step
              return (
                <li key={s.n} className="relative flex gap-4 pb-6">
                  {s.n !== steps.length && (
                    <span className="absolute left-[18px] top-9 h-full w-px bg-white/10" />
                  )}
                  <span
                    className={cx(
                      'grid h-9 w-9 flex-shrink-0 place-items-center rounded-full text-sm font-bold',
                      done ? 'bg-brand-500 text-white' : active ? 'bg-brand-500 text-white' : 'bg-white/10 text-white/50',
                    )}
                  >
                    {done ? <Check className="h-4 w-4" /> : s.n}
                  </span>
                  <div>
                    <p className={cx('font-bold', active || done ? 'text-white' : 'text-white/50')}>
                      {s.title} {done && <Badge color="amber" className="ml-1 align-middle">Done</Badge>}
                    </p>
                    <p className="text-sm text-white/40">{s.desc}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>

        <div>
          <div className="rounded-2xl border border-white/10 p-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-500/90"><CircleHelp className="h-5 w-5" /></span>
            <p className="mt-3 font-bold">Need help?</p>
            <p className="text-sm text-white/50">Our team is ready to assist you with your setup.</p>
            <button className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-brand-400">
              Contact Support <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-white/50">
              <span>Setup Progress</span>
              <span>{step} / 3</span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-white/10">
              <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${(step / 3) * 100}%` }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Form panel */}
      <main className="m-2 flex-1 overflow-y-auto rounded-3xl bg-white sm:m-3">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5 sm:px-10">
          <Badge color="gray">Step {step} of 3</Badge>
          <button className="inline-flex items-center gap-1 text-sm font-medium text-gray-400 hover:text-gray-600">
            <CircleHelp className="h-4 w-4" /> Help
          </button>
        </div>

        <div className="mx-auto max-w-2xl px-6 py-10 sm:px-10">
          {step === 1 && (
            <>
              <Badge color="amber"><Store className="h-3.5 w-3.5" /> Restaurant Info</Badge>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-ink-900">Let&apos;s get started</h1>
              <p className="mt-2 text-gray-500">Tell us about your restaurant. This helps us personalize your experience.</p>

              <div className="mt-8 space-y-5">
                <Field label="Restaurant Name" required hint="This will appear on your digital menu and customer-facing pages.">
                  <div className="relative">
                    <Store className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input defaultValue={user?.restaurantName} placeholder="e.g. Casa Bella Ristorante"
                      className="w-full rounded-xl border border-brand-400 bg-white py-2.5 pl-9 pr-9 text-sm outline-none ring-2 ring-brand-100" />
                    <Check className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-500" />
                  </div>
                </Field>
                <Field label="Phone Number" required>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input placeholder="(555) 000-0000"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100" />
                  </div>
                </Field>
                <Field label="Street Address" required>
                  <div className="relative">
                    <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input placeholder="e.g. 123 Main Street, Suite 4"
                      className="w-full rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100" />
                  </div>
                </Field>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="City" required>
                    <Input placeholder="e.g. New York" />
                  </Field>
                  <Field label="Country" required>
                    <div className="relative">
                      <Globe className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                      <select className="w-full appearance-none rounded-xl border border-gray-200 bg-gray-50/70 py-2.5 pl-9 pr-3 text-sm text-gray-600 outline-none focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-100">
                        <option>Select country</option>
                        <option>United States</option>
                        <option>United Kingdom</option>
                        <option>Rwanda</option>
                        <option>Japan</option>
                      </select>
                    </div>
                  </Field>
                </div>
                <Field label="Postal / ZIP Code">
                  <Input placeholder="e.g. 10001" />
                </Field>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <Badge color="amber"><UtensilsCrossed className="h-3.5 w-3.5" /> Type & Timings</Badge>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-ink-900">Restaurant Details</h1>
              <p className="mt-2 text-gray-500">What kind of food do you serve and when are you open?</p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <Field label="Restaurant Type" required>
                  <select className="w-full appearance-none rounded-xl border border-brand-400 bg-white py-2.5 px-3 text-sm outline-none ring-2 ring-brand-100">
                    <option>Restaurant</option>
                    <option>Cafe</option>
                    <option>Hotel</option>
                    <option>Pub / Bar</option>
                  </select>
                </Field>
                <Field label="Seating Capacity">
                  <Input placeholder="e.g. 50" type="number" />
                </Field>
              </div>

              <div className="mt-5">
                <p className="text-sm font-semibold text-ink-800">Cuisine Type <span className="text-brand-500">*</span></p>
                <p className="text-xs text-gray-400">Select all that apply to your restaurant</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cuisines.map((c) => {
                    const on = selectedCuisines.includes(c)
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() =>
                          setSelectedCuisines((prev) => (on ? prev.filter((x) => x !== c) : [...prev, c]))
                        }
                        className={cx(
                          'rounded-full px-3 py-1.5 text-sm font-medium transition',
                          on ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200',
                        )}
                      >
                        {c} {on && '✕'}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="mt-8">
                <p className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
                  <Clock className="h-4 w-4" /> Operating Hours
                </p>
                <div className="overflow-hidden rounded-2xl border border-gray-100">
                  <div className="grid grid-cols-[1fr_auto_auto] items-center gap-3 bg-gray-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-wide text-gray-400">
                    <span>Day</span><span className="text-center">Opens — Closes</span><span>Open</span>
                  </div>
                  {hours.map((h, i) => (
                    <div key={h.day} className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-t border-gray-100 px-4 py-2.5">
                      <span className="text-sm font-medium text-ink-800">{h.day}</span>
                      <div className="flex items-center gap-2">
                        <input
                          value={h.enabled ? h.open : 'Closed'}
                          disabled={!h.enabled}
                          onChange={(e) => setHours((p) => p.map((x, xi) => (xi === i ? { ...x, open: e.target.value } : x)))}
                          className="w-24 rounded-lg border border-gray-200 px-2 py-1 text-center text-sm disabled:bg-gray-50 disabled:text-gray-400"
                        />
                        <span className="text-gray-300">—</span>
                        <input
                          value={h.enabled ? h.close : 'Closed'}
                          disabled={!h.enabled}
                          onChange={(e) => setHours((p) => p.map((x, xi) => (xi === i ? { ...x, close: e.target.value } : x)))}
                          className="w-24 rounded-lg border border-gray-200 px-2 py-1 text-center text-sm disabled:bg-gray-50 disabled:text-gray-400"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setHours((p) => p.map((x, xi) => (xi === i ? { ...x, enabled: !x.enabled } : x)))}
                        className={cx('relative h-6 w-11 rounded-full transition', h.enabled ? 'bg-brand-500' : 'bg-gray-200')}
                      >
                        <span className={cx('absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition', h.enabled ? 'left-[22px]' : 'left-0.5')} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <Badge color="amber"><UtensilsCrossed className="h-3.5 w-3.5" /> Create Menu</Badge>
              <h1 className="mt-4 text-4xl font-black tracking-tight text-ink-900">Build your digital menu</h1>
              <p className="mt-2 text-gray-500">Add a few dishes to get started. You can edit these anytime later.</p>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_120px_160px_auto]">
                <Input placeholder="Dish name" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                <Input placeholder="Price" type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} />
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-2.5 text-sm outline-none focus:border-brand-400"
                >
                  <option>Appetizers</option>
                  <option>Main Course</option>
                  <option>Desserts</option>
                  <option>Drinks</option>
                </select>
                <Button
                  type="button"
                  onClick={() => {
                    if (!draft.name) return
                    setDishes((p) => [...p, draft])
                    setDraft({ name: '', price: '', category: 'Appetizers' })
                  }}
                >
                  <Plus className="h-4 w-4" /> Add
                </Button>
              </div>

              <div className="mt-6 space-y-2">
                {dishes.map((d, i) => (
                  <div key={i} className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-card">
                    <div>
                      <p className="font-semibold text-ink-900">{d.name}</p>
                      <p className="text-xs text-gray-400">{d.category}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-brand-600">${d.price || '0'}</span>
                      <button onClick={() => setDishes((p) => p.filter((_, pi) => pi !== i))} className="text-gray-300 hover:text-rose-500">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {dishes.length === 0 && (
                  <p className="rounded-xl border border-dashed border-gray-200 py-8 text-center text-sm text-gray-400">
                    No dishes yet. Add your first dish above.
                  </p>
                )}
              </div>
            </>
          )}

          {/* Footer actions */}
          <div className="mt-10 flex items-center justify-between border-t border-gray-100 pt-6">
            <span className="inline-flex items-center gap-1.5 text-sm text-gray-400">
              <ShieldCheck className="h-4 w-4 text-emerald-500" /> Your data is encrypted &amp; secure
            </span>
            <div className="flex gap-3">
              {step > 1 ? (
                <Button variant="outline" onClick={() => setStep((s) => s - 1)}>
                  <ArrowLeft className="h-4 w-4" /> Back
                </Button>
              ) : (
                <Button variant="outline">Save Draft</Button>
              )}
              {step < 3 ? (
                <Button onClick={() => setStep((s) => s + 1)}>
                  Next Step <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button onClick={finish}>
                  Finish Setup <Check className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
