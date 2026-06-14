import { useState } from 'react'
import { Plus, Pencil, Trash2, Search } from 'lucide-react'
import { DashboardLayout } from '../../components/DashboardLayout'
import { Card, Badge, Button, Input, Field, cx } from '../../components/ui'
import { ownerNav, ownerLive } from '../../lib/ownerNav'
import { menuItems as seed } from '../../data/seed'
import { useApp } from '../../context/AppContext'
import { uid } from '../../lib/uid'
import type { MenuItem } from '../../types'

const categories = ['All', 'Appetizers', 'Main Course', 'Desserts', 'Drinks'] as const

export default function MenuManager() {
  const { notify } = useApp()
  const [items, setItems] = useState<MenuItem[]>(seed)
  const [cat, setCat] = useState<(typeof categories)[number]>('All')
  const [q, setQ] = useState('')
  const [adding, setAdding] = useState(false)
  const [draft, setDraft] = useState({ name: '', price: '', category: 'Appetizers', description: '' })

  const visible = items.filter(
    (i) => (cat === 'All' || i.category === cat) && i.name.toLowerCase().includes(q.toLowerCase()),
  )

  const addItem = () => {
    if (!draft.name) return
    const item: MenuItem = {
      id: uid('m_'),
      name: draft.name,
      price: Number(draft.price) || 0,
      category: draft.category as MenuItem['category'],
      description: draft.description || 'Freshly prepared by our kitchen.',
      image: `https://picsum.photos/seed/${encodeURIComponent(draft.name)}/600/400`,
    }
    setItems((p) => [item, ...p])
    notify({ title: 'Menu updated', body: `${item.name} added to your menu.`, kind: 'system' })
    setDraft({ name: '', price: '', category: 'Appetizers', description: '' })
    setAdding(false)
  }

  return (
    <DashboardLayout
      nav={ownerNav}
      live={ownerLive}
      liveFooter={<span className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Kitchen Open</span>}
      title="Menu"
      subtitle="Manage your digital menu and pricing"
      headerActions={<Button onClick={() => setAdding((a) => !a)}><Plus className="h-4 w-4" /> Add Dish</Button>}
    >
      {adding && (
        <Card className="mb-5 p-5">
          <p className="mb-4 font-bold text-ink-900">New dish</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" required><Input value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. Truffle Pasta" /></Field>
            <Field label="Price (USD)" required><Input type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: e.target.value })} placeholder="0.00" /></Field>
            <Field label="Category">
              <select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} className="w-full rounded-xl border border-gray-200 bg-gray-50/70 px-3 py-2.5 text-sm outline-none focus:border-brand-400">
                {categories.slice(1).map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Description"><Input value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} placeholder="Short description" /></Field>
          </div>
          <div className="mt-4 flex gap-2">
            <Button onClick={addItem}>Save Dish</Button>
            <Button variant="outline" onClick={() => setAdding(false)}>Cancel</Button>
          </div>
        </Card>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 rounded-xl bg-white p-1.5 shadow-card">
          {categories.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={cx('rounded-lg px-3.5 py-2 text-sm font-semibold transition', cat === c ? 'bg-brand-500 text-white' : 'text-gray-500 hover:bg-gray-50')}>
              {c}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search menu..." className="w-56 rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {visible.map((i) => (
          <Card key={i.id} className="overflow-hidden">
            <div className="relative">
              <img src={i.image} alt={i.name} className="h-40 w-full object-cover" />
              {i.tag && <span className="absolute right-3 top-3"><Badge color="amber">{i.tag}</Badge></span>}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-ink-900">{i.name}</p>
                  <p className="text-xs text-gray-400">{i.category}</p>
                </div>
                <span className="font-extrabold text-brand-600">${i.price}</span>
              </div>
              <p className="mt-2 line-clamp-2 text-xs text-gray-500">{i.description}</p>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1"><Pencil className="h-3.5 w-3.5" /> Edit</Button>
                <Button size="sm" variant="danger" onClick={() => setItems((p) => p.filter((x) => x.id !== i.id))}><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  )
}
