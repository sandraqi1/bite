import { LayoutGrid, Users2, LineChart as LineIcon, Settings, Plus, Store, Building2, Beer, Zap } from 'lucide-react'
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts'
import { DashboardLayout, type NavItem } from '../../components/DashboardLayout'
import { Card, Badge, cx } from '../../components/ui'
import { clients, revenueTrend } from '../../data/seed'

const adminNav: NavItem[] = [
  { to: '/admin', label: 'Overview', icon: LayoutGrid },
  { to: '/admin/clients', label: 'Clients', icon: Users2, badge: 12 },
  { to: '/admin/analytics', label: 'Analytics', icon: LineIcon },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

const kpis = [
  { label: 'Total Clients', value: '1,240', delta: '+12%', goal: '72% of goal', pct: 72, bar: 'bg-brand-500', icon: Store, bg: 'bg-brand-100', color: 'text-brand-600' },
  { label: 'Total Revenue', value: '$45,200', delta: '+8%', goal: '58% of goal', pct: 58, bar: 'bg-emerald-500', icon: LineIcon, bg: 'bg-emerald-100', color: 'text-emerald-600' },
  { label: 'Total Orders', value: '15,600', delta: '+15%', goal: '84% of goal', pct: 84, bar: 'bg-violet-500', icon: Users2, bg: 'bg-violet-100', color: 'text-violet-600' },
]

const catColor: Record<string, string> = { RESTO: 'amber', HOTEL: 'blue', PUB: 'purple' }
const catIcon: Record<string, typeof Store> = { RESTO: Store, HOTEL: Building2, PUB: Beer }

export default function AdminOverview() {
  return (
    <DashboardLayout
      nav={adminNav}
      sectionLabel="Admin Panel"
      liveTitle="Platform Health"
      live={[
        { label: 'Active Clients', value: '1,198' },
        { label: 'Pending Review', value: 42 },
        { label: 'Churned (30d)', value: 8, accent: true },
      ]}
      liveFooter={<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> All Systems Operational</span>}
      quickAction={
        <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 py-3 text-sm font-bold text-white hover:bg-brand-600">
          <Plus className="h-4 w-4" /> Add New Client
        </button>
      }
      title="Admin Overview"
      subtitle="Monday, 24 June 2025 · Last updated just now"
      searchPlaceholder="Search clients, revenue..."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        {kpis.map((k) => (
          <Card key={k.label} className="p-5">
            <div className="flex items-start justify-between">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${k.bg} ${k.color}`}><k.icon className="h-5 w-5" /></span>
              <Badge color="green">{k.delta}</Badge>
            </div>
            <p className="mt-4 text-3xl font-extrabold text-ink-900">{k.value}</p>
            <p className="text-sm text-gray-400">{k.label}</p>
            <div className="mt-3 h-1.5 rounded-full bg-gray-100">
              <div className={cx('h-full rounded-full', k.bar)} style={{ width: `${k.pct}%` }} />
            </div>
            <p className="mt-1 text-right text-xs text-gray-400">{k.goal}</p>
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
            <div className="flex gap-2">
              <Badge color="amber">Revenue</Badge>
              <Badge color="blue">Orders</Badge>
            </div>
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueTrend}>
                <defs>
                  <linearGradient id="arev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="d" tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 11, fill: '#9ca3af' }} width={40} />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2.5} fill="url(#arev)" />
                <Area type="monotone" dataKey="orders" stroke="#60a5fa" strokeWidth={2} strokeDasharray="4 4" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Revenue by category</p>
            <div className="mt-4 space-y-4">
              {[
                { name: 'Restaurant', pct: 54, bar: 'bg-brand-500' },
                { name: 'Hotel', pct: 28, bar: 'bg-sky-500' },
                { name: 'Pub / Bar', pct: 18, bar: 'bg-violet-500' },
              ].map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">{c.name}</span>
                    <span className="font-bold text-ink-900">{c.pct}%</span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-gray-100">
                    <div className={cx('h-full rounded-full', c.bar)} style={{ width: `${c.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="bg-ink-900 p-5 text-white">
            <div className="flex items-center justify-between text-xs uppercase tracking-wide text-white/50">
              Monthly Recurring <span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-500/90 text-white"><Zap className="h-4 w-4" /></span>
            </div>
            <p className="mt-3 text-3xl font-extrabold">$12,480</p>
            <p className="text-xs text-white/50">MRR · June 2025</p>
            <p className="mt-2 text-xs font-semibold text-emerald-400">↗ +6.4% vs last month</p>
          </Card>
        </div>
      </div>

      <Card className="mt-6 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <div>
            <p className="font-bold text-ink-900">Recent Clients</p>
            <p className="text-xs text-gray-400">Latest 5 restaurants that joined BiteMenu</p>
          </div>
          <button className="rounded-xl border border-brand-200 px-3 py-1.5 text-sm font-semibold text-brand-600 hover:bg-brand-50">View All Clients</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-y border-gray-100 text-left text-[11px] uppercase tracking-wide text-gray-400">
                <th className="px-5 py-3 font-semibold">Restaurant Name</th>
                <th className="px-5 py-3 font-semibold">Category</th>
                <th className="px-5 py-3 font-semibold">Signup Date</th>
                <th className="px-5 py-3 font-semibold">Plan</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => {
                const Icon = catIcon[c.category]
                return (
                  <tr key={c.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-lg bg-gray-100 text-gray-500"><Icon className="h-4 w-4" /></span>
                        <div>
                          <p className="font-semibold text-ink-900">{c.name}</p>
                          <p className="text-xs text-gray-400">{c.city}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4"><Badge color={catColor[c.category] as 'amber'}>{c.category}</Badge></td>
                    <td className="px-5 py-4 text-gray-600">{c.signup}</td>
                    <td className="px-5 py-4 font-medium text-ink-900">{c.plan}</td>
                    <td className="px-5 py-4">
                      <Badge color={c.status === 'Active' ? 'green' : c.status === 'Trial' ? 'amber' : 'red'}>● {c.status}</Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </DashboardLayout>
  )
}
