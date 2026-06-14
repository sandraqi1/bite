import { useState } from 'react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Card, Badge, cx } from '../../components/ui'
import { ownerNav, ownerLive } from '../../lib/ownerNav'

type Status = 'Available' | 'Occupied' | 'Reserved'
interface Table {
  id: number
  seats: number
  status: Status
}

const initial: Table[] = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  seats: [2, 4, 4, 6, 2, 8, 4, 2, 6, 4, 2, 10][i],
  status: (['Occupied', 'Available', 'Reserved', 'Occupied', 'Available', 'Available', 'Occupied', 'Reserved', 'Available', 'Occupied', 'Available', 'Reserved'] as Status[])[i],
}))

const cycle: Record<Status, Status> = { Available: 'Reserved', Reserved: 'Occupied', Occupied: 'Available' }
const color: Record<Status, string> = {
  Available: 'border-emerald-200 bg-emerald-50',
  Occupied: 'border-brand-200 bg-brand-50',
  Reserved: 'border-sky-200 bg-sky-50',
}
const badge: Record<Status, 'green' | 'amber' | 'blue'> = { Available: 'green', Occupied: 'amber', Reserved: 'blue' }

export default function Tables() {
  const [tables, setTables] = useState<Table[]>(initial)
  const count = (s: Status) => tables.filter((t) => t.status === s).length

  return (
    <DashboardLayout
      nav={ownerNav}
      live={ownerLive}
      liveFooter={<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Kitchen Open</span>}
      title="Tables"
      subtitle="Floor plan & live table status — click a table to change status"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {(['Available', 'Occupied', 'Reserved'] as Status[]).map((s) => (
          <Card key={s} className="p-5">
            <p className="text-sm text-gray-400">{s}</p>
            <p className="mt-1 text-3xl font-extrabold text-ink-900">{count(s)}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {tables.map((t) => (
          <button
            key={t.id}
            onClick={() => setTables((p) => p.map((x) => (x.id === t.id ? { ...x, status: cycle[x.status] } : x)))}
            className={cx('rounded-2xl border-2 p-5 text-center transition hover:shadow-card', color[t.status])}
          >
            <p className="text-2xl font-extrabold text-ink-900">T{t.id}</p>
            <p className="text-xs text-gray-500">{t.seats} seats</p>
            <span className="mt-2 inline-block"><Badge color={badge[t.status]}>{t.status}</Badge></span>
          </button>
        ))}
      </div>
    </DashboardLayout>
  )
}
