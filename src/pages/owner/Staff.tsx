import { useState } from 'react'
import { ChefHat, UserCheck, Users, UserX, ArrowUpDown } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Card, Badge, Avatar } from '../../components/ui'
import { ownerNav, ownerLive } from '../../lib/ownerNav'
import { staff } from '../../data/seed'

const stats = [
  { label: 'Chefs', value: 3, tag: 'LIVE', icon: ChefHat, bg: 'bg-brand-100', color: 'text-brand-500', tagColor: 'amber' as const },
  { label: 'Available', value: 6, tag: 'Working', icon: UserCheck, bg: 'bg-sky-100', color: 'text-sky-500', tagColor: 'blue' as const },
  { label: 'Staff', value: 24, tag: 'Present', icon: Users, bg: 'bg-emerald-100', color: 'text-emerald-500', tagColor: 'green' as const },
  { label: 'Absent Staff', value: 2, tag: 'Absent', icon: UserX, bg: 'bg-rose-100', color: 'text-rose-500', tagColor: 'red' as const },
]

const tabs = ['Applications', 'Best selling', 'Accepted', 'Rejected']

export default function Staff() {
  const [tab, setTab] = useState('Applications')
  const present = staff.filter((s) => s.state === 'Present')
  const absent = staff.filter((s) => s.state === 'Absent')

  return (
    <DashboardLayout
      nav={ownerNav}
      live={ownerLive}
      liveFooter={<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Kitchen Open</span>}
      title="Staff"
      subtitle="Monday, 24 June 2025 · Real-time updates"
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <div className="flex items-start justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${s.bg} ${s.color}`}>
                <s.icon className="h-5 w-5" />
              </span>
              <Badge color={s.tagColor}>{s.tag}</Badge>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-ink-900">{s.value}</p>
            <p className="text-sm text-gray-400">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 rounded-xl bg-white p-1.5 shadow-card">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                tab === t ? 'bg-brand-500 text-white' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {t}
              {t === 'Applications' && <span className={`grid h-5 min-w-[20px] place-items-center rounded-full px-1 text-[10px] ${tab === t ? 'bg-white/25' : 'bg-gray-200 text-gray-600'}`}>5</span>}
              {t === 'Best selling' && <span className={`grid h-5 min-w-[20px] place-items-center rounded-full px-1 text-[10px] ${tab === t ? 'bg-white/25' : 'bg-gray-200 text-gray-600'}`}>3</span>}
            </button>
          ))}
        </div>
        <button className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-semibold text-ink-800 hover:bg-gray-50">
          <ArrowUpDown className="h-4 w-4" /> Sort: Newest
        </button>
      </div>

      <Card className="mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-[11px] uppercase tracking-wide text-gray-400">
                <th className="px-5 py-3 font-semibold">Staff ID</th>
                <th className="px-5 py-3 font-semibold">Names</th>
                <th className="px-5 py-3 font-semibold">Role / Orders</th>
                <th className="px-5 py-3 font-semibold">Time</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">State</th>
              </tr>
            </thead>
            <tbody>
              {present.map((s) => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-5 py-4 font-bold text-ink-900">{s.id}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={s.avatar} alt={s.name} size={36} />
                      <div>
                        <p className="font-semibold text-ink-900">{s.name}</p>
                        <p className="text-xs text-gray-400">{s.table}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge color="amber">{s.role}</Badge>
                      {s.orders?.map((o) => (
                        <span key={o.name} className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">{o.qty}× {o.name}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-xs text-brand-500">● {s.time}</td>
                  <td className="px-5 py-4"><Badge color="amber">{s.status}</Badge></td>
                  <td className="px-5 py-4 text-right"><Badge color="green">✓ Present</Badge></td>
                </tr>
              ))}

              <tr className="bg-sky-50/40">
                <td colSpan={6} className="px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-sky-600">
                  Absent staff
                </td>
              </tr>
              {absent.map((s) => (
                <tr key={s.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="px-5 py-4 font-bold text-ink-900">{s.id}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={s.avatar} alt={s.name} size={36} />
                      <div>
                        <p className="font-semibold text-ink-900">{s.name}</p>
                        <p className="text-xs text-gray-400">{s.table}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4"><Badge color="gray">{s.role}</Badge></td>
                  <td className="px-5 py-4 text-xs text-sky-500">● {s.time}</td>
                  <td className="px-5 py-4"><Badge color="blue">{s.status}</Badge></td>
                  <td className="px-5 py-4 text-right"><Badge color="red">✕ Absent</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-400">
          Showing {staff.length} staff · Present today: <span className="font-bold text-emerald-600">{present.length}</span>
        </div>
      </Card>
    </DashboardLayout>
  )
}
