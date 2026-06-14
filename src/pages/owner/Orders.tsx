import { useMemo, useState } from 'react'
import { Flame, CookingPot, CheckCircle2, XCircle, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Card, Badge, Button, Avatar } from '../../components/ui'
import { ownerNav, ownerLive } from '../../lib/ownerNav'
import { orders as seedOrders } from '../../data/seed'
import { useApp } from '../../context/AppContext'
import type { Order } from '../../types'

const tabs: { key: Order['status']; label: string }[] = [
  { key: 'New Order', label: 'New Orders' },
  { key: 'In Progress', label: 'In Progress' },
  { key: 'Delivered', label: 'Delivered' },
  { key: 'Rejected', label: 'Rejected' },
]

const stats = [
  { label: 'New Orders', value: 5, tag: 'LIVE', icon: Flame, color: 'text-brand-500', bg: 'bg-brand-100', tagColor: 'amber' as const },
  { label: 'In Progress', value: 3, tag: 'COOKING', icon: CookingPot, color: 'text-sky-500', bg: 'bg-sky-100', tagColor: 'blue' as const },
  { label: 'Delivered', value: 24, tag: 'TODAY', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-100', tagColor: 'green' as const },
  { label: 'Rejected', value: 2, tag: 'TODAY', icon: XCircle, color: 'text-rose-500', bg: 'bg-rose-100', tagColor: 'red' as const },
]

export default function Orders() {
  const { notify } = useApp()
  const [orders, setOrders] = useState<Order[]>(seedOrders)
  const [tab, setTab] = useState<Order['status']>('New Order')

  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    orders.forEach((o) => (c[o.status] = (c[o.status] ?? 0) + 1))
    return c
  }, [orders])

  const setStatus = (id: string, status: Order['status']) => {
    setOrders((p) => p.map((o) => (o.id === id ? { ...o, status } : o)))
    notify({
      title: status === 'Rejected' ? 'Order rejected' : `Order ${status.toLowerCase()}`,
      body: `Order ${id} is now ${status}.`,
      kind: 'order',
    })
  }

  const visible = orders.filter((o) => o.status === tab)
  const revenue = orders.reduce((s, o) => s + o.total, 0)

  return (
    <DashboardLayout
      nav={ownerNav}
      live={ownerLive}
      liveFooter={<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Kitchen Open</span>}
      liveTitle="Live Status"
      title="Orders"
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
            <p className="mt-4 text-3xl font-extrabold text-ink-900">{counts[s.label] ?? s.value}</p>
            <p className="text-sm text-gray-400">{s.label}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 rounded-xl bg-white p-1.5 shadow-card">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                tab === t.key ? 'bg-brand-500 text-white' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {t.label}
              {counts[t.key] ? (
                <span className={`grid h-5 min-w-[20px] place-items-center rounded-full px-1 text-[10px] ${tab === t.key ? 'bg-white/25' : 'bg-gray-200 text-gray-600'}`}>
                  {counts[t.key]}
                </span>
              ) : null}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm">
          <ArrowUpDown className="h-4 w-4" /> Sort: Newest
        </Button>
      </div>

      <Card className="mt-4 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-[11px] uppercase tracking-wide text-gray-400">
                <th className="px-5 py-3 font-semibold">Order ID</th>
                <th className="px-5 py-3 font-semibold">Customer</th>
                <th className="px-5 py-3 font-semibold">Items</th>
                <th className="px-5 py-3 font-semibold">Total</th>
                <th className="px-5 py-3 font-semibold">Time</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((o) => (
                <tr key={o.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                  <td className="px-5 py-4 font-bold text-ink-900">{o.id}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar src={o.avatar} alt={o.customer} size={36} />
                      <div>
                        <p className="font-semibold text-ink-900">{o.customer}</p>
                        <p className="text-xs text-gray-400">{o.table}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {o.items.map((it) => (
                        <span key={it.name} className="rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                          {it.qty}× {it.name}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-5 py-4 font-bold text-ink-900">${o.total.toFixed(2)}</td>
                  <td className="px-5 py-4 text-xs text-brand-500">● {o.time}</td>
                  <td className="px-5 py-4">
                    <Badge color={o.status === 'New Order' ? 'amber' : o.status === 'In Progress' ? 'blue' : o.status === 'Delivered' ? 'green' : 'red'}>
                      {o.status}
                    </Badge>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {o.status === 'New Order' && (
                        <>
                          <Button size="sm" onClick={() => setStatus(o.id, 'In Progress')}>Accept</Button>
                          <Button size="sm" variant="danger" onClick={() => setStatus(o.id, 'Rejected')}>Reject</Button>
                        </>
                      )}
                      {o.status === 'In Progress' && (
                        <Button size="sm" variant="success" onClick={() => setStatus(o.id, 'Delivered')}>Mark Delivered</Button>
                      )}
                      {(o.status === 'Delivered' || o.status === 'Rejected') && (
                        <span className="text-xs text-gray-400">No actions</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center text-sm text-gray-400">No orders in this category.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 text-sm text-gray-400">
          <span>Showing {orders.length} orders · Today&apos;s total revenue: <span className="font-bold text-brand-600">${revenue.toFixed(2)}</span></span>
          <div className="flex items-center gap-1">
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-gray-200 hover:bg-gray-50"><ChevronLeft className="h-4 w-4" /></button>
            <button className="grid h-8 w-8 place-items-center rounded-lg bg-brand-500 text-white">1</button>
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-gray-200 hover:bg-gray-50">2</button>
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-gray-200 hover:bg-gray-50">3</button>
            <button className="grid h-8 w-8 place-items-center rounded-lg border border-gray-200 hover:bg-gray-50"><ChevronRight className="h-4 w-4" /></button>
          </div>
        </div>
      </Card>
    </DashboardLayout>
  )
}
