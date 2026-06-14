import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TopNav } from '../../components/TopNav'
import { Button, Badge } from '../../components/ui'
import { menuItems } from '../../data/seed'
import { useApp } from '../../context/AppContext'

const customerLinks = [
  { to: '/app/menu', label: 'Menu' },
  { to: '/app/favorites', label: 'Favorites' },
  { to: '/chef', label: 'Find Chefs' },
]

export default function Favorites() {
  const { favorites, toggleFavorite, addToCart, notify } = useApp()
  const items = menuItems.filter((m) => favorites.includes(m.id))

  return (
    <div className="min-h-screen bg-gray-50">
      <TopNav links={customerLinks} />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-rose-100 text-rose-500"><Heart className="h-5 w-5 fill-current" /></span>
          <div>
            <h1 className="text-2xl font-extrabold text-ink-900">Your Favorites</h1>
            <p className="text-sm text-gray-400">{items.length} saved {items.length === 1 ? 'dish' : 'dishes'}</p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-gray-200 bg-white py-16 text-center">
            <Heart className="mx-auto h-10 w-10 text-gray-300" />
            <p className="mt-3 font-semibold text-ink-900">No favorites yet</p>
            <p className="text-sm text-gray-400">Tap the heart on any dish to save it here.</p>
            <Link to="/app/menu"><Button className="mt-5">Browse the menu</Button></Link>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((i) => (
              <div key={i.id} className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-card">
                <div className="relative">
                  <img src={i.image} alt={i.name} className="h-40 w-full object-cover" />
                  <button
                    onClick={() => toggleFavorite(i.id)}
                    className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-rose-500 text-white transition hover:bg-rose-600"
                    aria-label="Remove from favorites"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-ink-900">{i.name}</p>
                      <Badge color="gray">{i.category}</Badge>
                    </div>
                    <span className="font-extrabold text-brand-600">${i.price}</span>
                  </div>
                  <Button
                    variant="secondary"
                    className="mt-3 w-full"
                    onClick={() => {
                      addToCart(i.id)
                      notify({ title: 'Added to order', body: `${i.name} added to your cart.`, kind: 'order' })
                    }}
                  >
                    <ShoppingBag className="h-4 w-4" /> Add to Order
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
