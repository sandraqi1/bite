import { useNavigate } from 'react-router-dom'
import {
  BadgeCheck,
  MapPin,
  CalendarDays,
  Pencil,
  Share2,
  LogOut,
  Mail,
  Star,
  Store,
  GraduationCap,
  BriefcaseBusiness,
  Award,
} from 'lucide-react'
import { TopNav } from '../components/TopNav'
import { Card, Button, Badge, Stars } from '../components/ui'
import { useApp } from '../context/AppContext'
import { roleLabel } from '../lib/roles'
import { food } from '../data/seed'

const links = [
  { to: '/profile', label: 'Profile' },
  { to: '/app/menu', label: 'Menu' },
  { to: '/chef', label: 'Find Chefs' },
]

const experience = [
  { role: 'Executive Chef & Owner', place: 'Bella Vista Ristorante', period: '2018 — Present', desc: 'Leading a 24-person brigade, earned a Michelin recommendation in 2022.' },
  { role: 'Head Chef', place: 'Le Jardin, Paris', period: '2014 — 2018', desc: 'Directed seasonal tasting menus for a 90-seat fine dining room.' },
  { role: 'Sous Chef', place: 'The Grand Meridian', period: '2010 — 2014', desc: 'Managed the hot line and developed the signature lamb program.' },
]

export default function Profile() {
  const { user, chefProfile, logout, notify } = useApp()
  const navigate = useNavigate()
  if (!user) return null

  const isChef = user.role === 'chef'
  const specialties = (chefProfile?.specialties ?? 'French, Italian, Fine Dining, Hospitality')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  const stats = isChef
    ? [
        { label: 'Years Exp', value: chefProfile?.experienceYears || '12' },
        { label: 'Rating', value: '4.9' },
        { label: 'Hires', value: '34' },
      ]
    : [
        { label: 'Restaurants', value: '3' },
        { label: 'Years', value: '12' },
        { label: 'Rating', value: '4.9' },
      ]

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav links={links} />
      <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <Card className="overflow-hidden">
          <div className="relative h-44 sm:h-52">
            <img src={food('profilecover')} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          <div className="px-5 pb-6 sm:px-8">
            <div className="-mt-14 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <img src={user.avatar} alt={user.name} className="h-28 w-28 rounded-2xl border-4 border-white object-cover shadow-soft" />
                <div className="pb-1">
                  <p className="flex items-center gap-2 text-2xl font-black text-ink-900">
                    {user.name} <BadgeCheck className="h-5 w-5 text-sky-500" />
                  </p>
                  <p className="text-gray-500">{chefProfile?.headline || user.title || roleLabel[user.role]}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-gray-400">
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {user.location}</span>
                    <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Joined {user.joined}</span>
                    <span className="inline-flex items-center gap-1"><Stars rating={4.9} /> 4.9</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2 pb-1">
                <Button onClick={() => navigate(isChef ? '/chef/profile' : '/dashboard/settings')}>
                  <Pencil className="h-4 w-4" /> Edit Profile
                </Button>
                <Button variant="outline" onClick={() => notify({ title: 'Profile shared', body: 'Profile link copied to clipboard.', kind: 'system' })}>
                  <Share2 className="h-4 w-4" /> Share
                </Button>
                <Button variant="danger" onClick={() => { logout(); navigate('/login') }}>
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-100 pt-5">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="text-2xl font-extrabold text-ink-900">{s.value}</p>
                  <p className="text-xs text-gray-400">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_300px]">
          <div className="space-y-5">
            <Card className="p-6">
              <p className="text-lg font-bold text-ink-900">About</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {chefProfile?.bio ||
                  `${user.name} is an award-winning hospitality professional with over a decade of experience building and running successful restaurants. Passionate about seasonal ingredients, team culture, and delivering unforgettable guest experiences.`}
              </p>
            </Card>

            <Card className="p-6">
              <p className="flex items-center gap-2 text-lg font-bold text-ink-900"><BriefcaseBusiness className="h-5 w-5 text-brand-500" /> Experience</p>
              <div className="mt-4 space-y-5">
                {experience.map((e, i) => (
                  <div key={i} className="relative flex gap-4 pb-1">
                    <div className="flex flex-col items-center">
                      <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-100 text-brand-600"><Store className="h-4 w-4" /></span>
                      {i !== experience.length - 1 && <span className="mt-1 h-full w-px flex-1 bg-gray-100" />}
                    </div>
                    <div>
                      <p className="font-bold text-ink-900">{e.role}</p>
                      <p className="text-sm text-brand-600">{e.place}</p>
                      <p className="text-xs text-gray-400">{e.period}</p>
                      <p className="mt-1 text-sm text-gray-600">{e.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card className="p-6">
              <p className="flex items-center gap-2 text-lg font-bold text-ink-900"><GraduationCap className="h-5 w-5 text-brand-500" /> Education</p>
              <p className="mt-2 text-sm font-semibold text-ink-900">{chefProfile?.studies || 'Le Cordon Bleu, Paris'}</p>
              <p className="text-xs text-gray-400">Diplôme de Cuisine</p>
            </Card>

            <Card className="p-6">
              <p className="flex items-center gap-2 text-lg font-bold text-ink-900"><Award className="h-5 w-5 text-brand-500" /> Specialties</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {specialties.map((s) => <Badge key={s} color="amber">{s}</Badge>)}
              </div>
            </Card>

            <Card className="p-6">
              <p className="text-lg font-bold text-ink-900">Contact</p>
              <p className="mt-3 flex items-center gap-2 text-sm text-gray-600"><Mail className="h-4 w-4 text-gray-400" /> {user.email}</p>
              <p className="mt-2 flex items-center gap-2 text-sm text-gray-600"><Star className="h-4 w-4 text-gray-400" /> {roleLabel[user.role]}</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
