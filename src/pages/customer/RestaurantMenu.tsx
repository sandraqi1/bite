import { useMemo, useState } from 'react'
import { Heart, Search, Star, Clock, ShoppingBag, Plus, Minus, Calendar, Users, Flame, Trash2 } from 'lucide-react'
import { TopNav } from '../../components/TopNav'
import { Button, Badge, cx } from '../../components/ui'
import { menuItems, food } from '../../data/seed'
import { useApp } from '../../context/AppContext'
import type { MenuItem } from '../../types'

const categories: MenuItem['category'][] = ['Appetizers', 'Main Course', 'Desserts', 'Drinks']
const slots = ['18:30', '19:30', '20:30']

const customerLinks = [
  { to: '/app/menu', label: 'Menu' },
  { to: '/app/favorites', label: 'Favorites' },
  { to: '/chef', label: 'Find Chefs' },
]

export default function RestaurantMenu() {
  const { cart, addToCart, setCartQty, favorites, toggleFavorite, notify, clearCart } = useApp()
  const [cat, setCat] = useState<MenuItem['category']>('Appetizers')
  const [q, setQ] = useState('')
  const [slot, setSlot] = useState('18:30')
  const [guests, setGuests] = useState(2)

  const visible = menuItems.filter(
    (i) => i.category === cat && i.name.toLowerCase().includes(q.toLowerCase()),
  )

  const cartDetailed = useMemo(
    () =>
      cart
        .map((l) => ({ item: menuItems.find((m) => m.id === l.itemId)!, qty: l.qty }))
        .filter((c) => c.item),
    [cart],
  )
  const subtotal = cartDetailed.reduce((s, c) => s + c.item.price * c.qty, 0)
  const deliveryFee = cartDetailed.length ? 3.5 : 0
  const total = subtotal + deliveryFee

  const fav = (id: string) => {
    toggleFavorite(id)
    if (!favorites.includes(id)) {
      const item = menuItems.find((m) => m.id === id)
      notify({ title: 'Added to favorites', body: `${item?.name} saved to your favorites.`, kind: 'favorite' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav links={customerLinks} />
      <div className="mx-auto max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid lg:grid-cols-[1fr_360px]">
        {/* Main */}
        <div>
          {/* Hero */}
          <div className="relative overflow-hidden rounded-3xl">
            <img src={food('bellavista')} alt="Bella Vista" className="h-56 w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <h1 className="text-3xl font-black text-white">Bella Vista</h1>
              <div className="flex gap-2">
                <span className="inline-flex items-center gap-1 rounded-xl bg-black/40 px-3 py-1.5 text-sm font-bold text-white backdrop-blur">
                  <Star className="h-3.5 w-3.5 fill-brand-400 text-brand-400" /> 4.9
                </span>
                <span className="inline-flex items-center gap-1 rounded-xl bg-black/40 px-3 py-1.5 text-sm font-bold text-white backdrop-blur">
                  <Clock className="h-3.5 w-3.5" /> 25–35 min
                </span>
              </div>
            </div>
          </div>

          {/* Category tabs */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  className={cx('rounded-xl px-4 py-2 text-sm font-semibold transition', cat === c ? 'bg-brand-500 text-white' : 'bg-white text-gray-500 shadow-card hover:bg-gray-50')}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search menu..." className="w-48 rounded-xl border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
            </div>
          </div>

          <h2 className="mt-6 text-xl font-extrabold text-ink-900">Popular {cat}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {visible.map((i) => {
              const isFav = favorites.includes(i.id)
              return (
                <div key={i.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
                  <div className="relative">
                    <img src={i.image} alt={i.name} className="h-44 w-full object-cover" />
                    {i.tag && <span className="absolute left-3 top-3"><Badge color="amber">{i.tag}</Badge></span>}
                    {i.spicy && <span className="absolute left-3 top-3"><Badge color="red"><Flame className="h-3 w-3" /> Spicy</Badge></span>}
                    <button
                      onClick={() => fav(i.id)}
                      aria-label="Toggle favorite"
                      className={cx('absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full backdrop-blur transition', isFav ? 'bg-rose-500 text-white' : 'bg-white/90 text-gray-500 hover:text-rose-500')}
                    >
                      <Heart className={cx('h-4 w-4', isFav && 'fill-current')} />
                    </button>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <p className="font-bold text-ink-900">{i.name}</p>
                      <span className="font-extrabold text-brand-600">${i.price}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-gray-500">{i.description}</p>
                    <Button variant="secondary" className="mt-3 w-full" onClick={() => addToCart(i.id)}>
                      <ShoppingBag className="h-4 w-4" /> Add to Order
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Sidebar */}
        <div className="mt-6 space-y-4 lg:mt-0">
          {/* Booking */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-card">
            <p className="flex items-center gap-2 font-bold text-ink-900"><span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-100 text-brand-600"><Calendar className="h-4 w-4" /></span> Table Booking</p>
            <div className="mt-4 space-y-3">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Select Date</span>
                <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 text-sm">
                  <Calendar className="h-4 w-4 text-gray-400" /> Tomorrow, Oct 24
                </div>
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Guests</span>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 text-sm">
                    <Users className="h-4 w-4 text-gray-400" />
                    <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full bg-transparent outline-none">
                      {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} People</option>)}
                    </select>
                  </div>
                </label>
                <label className="block">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Time</span>
                  <div className="mt-1 flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5 text-sm">
                    <Clock className="h-4 w-4 text-gray-400" /> {slot}
                  </div>
                </label>
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-gray-400">Available Slots</span>
                <div className="mt-1 flex gap-2">
                  {slots.map((s) => (
                    <button key={s} onClick={() => setSlot(s)} className={cx('rounded-lg px-3 py-1.5 text-sm font-semibold transition', slot === s ? 'bg-brand-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')}>{s}</button>
                  ))}
                </div>
              </div>
              <Button className="w-full" onClick={() => notify({ title: 'Table booked!', body: `Table for ${guests} confirmed at ${slot}, tomorrow.`, kind: 'system' })}>
                Confirm Booking
              </Button>
            </div>
          </div>

          {/* Cart */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-2 font-bold text-ink-900"><span className="grid h-7 w-7 place-items-center rounded-lg bg-brand-100 text-brand-600"><ShoppingBag className="h-4 w-4" /></span> Your Order</p>
              <Badge color="gray">{cartDetailed.length} items</Badge>
            </div>

            <div className="mt-4 space-y-3">
              {cartDetailed.length === 0 && (
                <p className="rounded-xl border border-dashed border-gray-200 py-8 text-center text-sm text-gray-400">Your cart is empty. Add some dishes!</p>
              )}
              {cartDetailed.map(({ item, qty }) => (
                <div key={item.id} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-ink-900">{item.name}</p>
                    <p className="text-xs text-gray-400">${item.price}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button onClick={() => setCartQty(item.id, qty - 1)} className="grid h-7 w-7 place-items-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">
                      {qty === 1 ? <Trash2 className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
                    </button>
                    <span className="w-5 text-center text-sm font-bold">{qty}</span>
                    <button onClick={() => setCartQty(item.id, qty + 1)} className="grid h-7 w-7 place-items-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {cartDetailed.length > 0 && (
              <>
                <div className="mt-4 space-y-1.5 border-t border-gray-100 pt-4 text-sm">
                  <div className="flex justify-between text-gray-500"><span>Subtotal</span><span className="font-semibold text-ink-900">${subtotal.toFixed(2)}</span></div>
                  <div className="flex justify-between text-gray-500"><span>Delivery Fee</span><span className="font-semibold text-ink-900">${deliveryFee.toFixed(2)}</span></div>
                  <div className="flex justify-between pt-1 text-base"><span className="font-bold text-ink-900">Total</span><span className="font-extrabold text-brand-600">${total.toFixed(2)}</span></div>
                </div>
                <Button
                  variant="dark"
                  className="mt-4 w-full"
                  onClick={() => {
                    notify({ title: 'Order placed!', body: `Your order of $${total.toFixed(2)} is on its way.`, kind: 'order' })
                    clearCart()
                  }}
                >
                  Checkout
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
