import { DollarSign, ShoppingBag, Users, TrendingUp } from 'lucide-react'
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Card, Badge, Avatar } from '../../components/ui'
import { ownerNav, ownerLive } from '../../lib/ownerNav'
import { orders, revenueTrend } from '../../data/seed'
import { useApp } from '../../context/AppContext'

const kpis = [
  { label: 'Revenue Today', value: '$338.80', delta: '+12%', icon: DollarSign, bg: 'bg-emerald-100', color: 'text-emerald-600' },
  { label: 'Orders Today', value: '34', delta: '+8%', icon: ShoppingBag, bg: 'bg-brand-100', color: 'text-brand-600' },
  { label: 'Active Tables', value: '11', delta: '+3', icon: Users, bg: 'bg-sky-100', color: 'text-sky-600' },
  { label: 'Avg. Ticket', value: '$28.40', delta: '+5%', icon: TrendingUp, bg: 'bg-violet-100', color: 'text-violet-600' },
]

export default function OwnerDashboard() {
  const { user } = useApp()
  return (
    <DashboardLayout
      nav={ownerNav}
      live={ownerLive}
      liveFooter={<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Kitchen Open</span>}
      title={`Welcome back, ${user?.name?.split(' ')[0] ?? 'Owner'}`}
      subtitle="Here's how your restaurant is doing today."
    >
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((k) => (
          <Card key={k.label} className="p-5">
            <div className="flex items-start justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${k.bg} ${k.color}`}><k.icon className="h-5 w-5" /></span>
              <Badge color="green">{k.delta}</Badge>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-ink-900">{k.value}</p>
            <p className="text-sm text-gray-400">{k.label}</p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-ink-900">Revenue Trend</p>
              <p className="text-xs text-gray-400">Last 30 days · Daily revenue in USD</p>
            </div>
            <Badge color="amber">Revenue</Badge>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend}>
                <defs>
                  <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2.5} fill="url(#rev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <p className="font-bold text-ink-900">Recent Orders</p>
          <div className="mt-3 space-y-3">
            {orders.slice(0, 5).map((o) => (
              <div key={o.id} className="flex items-center gap-3">
                <Avatar src={o.avatar} alt={o.customer} size={36} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink-900">{o.customer}</p>
                  <p className="text-xs text-gray-400">{o.id} · {o.table}</p>
                </div>
                <span className="text-sm font-bold text-brand-600">${o.total.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </DashboardLayout>
  )
}
