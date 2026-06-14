import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { AppNotification, CartLine, ChefProfileData, Role, User } from '../types'
import { avatar } from '../data/seed'
import { uid } from '../lib/uid'

interface SignupInput {
  name: string
  email: string
  role: Role
  staffKind?: User['staffKind']
  restaurantName?: string
}

interface AppState {
  user: User | null
  notifications: AppNotification[]
  favorites: string[]
  cart: CartLine[]
  chefProfile: ChefProfileData | null
  hasOnboarded: boolean
  login: (email: string, role?: Role) => User
  signup: (input: SignupInput) => User
  logout: () => void
  notify: (n: Omit<AppNotification, 'id' | 'time' | 'read'>) => void
  markAllRead: () => void
  markRead: (id: string) => void
  toggleFavorite: (id: string) => void
  addToCart: (itemId: string, qty?: number) => void
  setCartQty: (itemId: string, qty: number) => void
  clearCart: () => void
  setChefProfile: (p: ChefProfileData) => void
  setHasOnboarded: (v: boolean) => void
}

const AppContext = createContext<AppState | null>(null)

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

const seedNotifications = (userId: string): AppNotification[] => [
  { id: 'n1', title: 'New order received', body: 'Order #1042 from James Carter · Table 4', time: '2m ago', read: false, kind: 'order', forUserId: userId },
  { id: 'n2', title: 'Welcome to BiteMenu', body: 'Your account is ready. Explore your dashboard.', time: '1h ago', read: false, kind: 'system', forUserId: userId },
]

const roleName: Record<Role, string> = {
  customer: 'Jordan Diner',
  chef: 'Marcus Thorne',
  staff: 'Sophia Lee',
  owner: 'Alex Renard',
  admin: 'Alex Renard',
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => load<User | null>('bm_user', null))
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    load<AppNotification[]>('bm_notifications', []),
  )
  const [favorites, setFavorites] = useState<string[]>(() => load<string[]>('bm_favorites', []))
  const [cart, setCart] = useState<CartLine[]>(() => load<CartLine[]>('bm_cart', []))
  const [chefProfile, setChefProfileState] = useState<ChefProfileData | null>(() =>
    load<ChefProfileData | null>('bm_chef_profile', null),
  )
  const [hasOnboarded, setHasOnboardedState] = useState<boolean>(() =>
    load<boolean>('bm_onboarded', false),
  )

  useEffect(() => localStorage.setItem('bm_user', JSON.stringify(user)), [user])
  useEffect(() => localStorage.setItem('bm_notifications', JSON.stringify(notifications)), [notifications])
  useEffect(() => localStorage.setItem('bm_favorites', JSON.stringify(favorites)), [favorites])
  useEffect(() => localStorage.setItem('bm_cart', JSON.stringify(cart)), [cart])
  useEffect(() => localStorage.setItem('bm_chef_profile', JSON.stringify(chefProfile)), [chefProfile])
  useEffect(() => localStorage.setItem('bm_onboarded', JSON.stringify(hasOnboarded)), [hasOnboarded])

  const makeUser = useCallback((input: SignupInput): User => {
    const id = uid('u_')
    return {
      id,
      name: input.name || roleName[input.role],
      email: input.email,
      role: input.role,
      staffKind: input.staffKind,
      restaurantName: input.restaurantName,
      avatar: avatar(Math.floor(Math.random() * 60) + 1),
      title:
        input.role === 'chef'
          ? 'Professional Chef'
          : input.role === 'owner'
            ? 'Restaurant Owner & Hospitality Consultant'
            : input.role === 'admin'
              ? 'Super Admin'
              : input.role === 'staff'
                ? (input.staffKind ?? 'Staff')
                : 'Food Lover',
      location: 'San Francisco, CA',
      joined: 'March 2023',
    }
  }, [])

  const login = useCallback(
    (email: string, role: Role = 'owner') => {
      const u = makeUser({ name: roleName[role], email, role })
      setUser(u)
      setNotifications(seedNotifications(u.id))
      setHasOnboardedState(role !== 'owner')
      return u
    },
    [makeUser],
  )

  const signup = useCallback(
    (input: SignupInput) => {
      const u = makeUser(input)
      setUser(u)
      setNotifications(seedNotifications(u.id))
      setHasOnboardedState(input.role !== 'owner')
      return u
    },
    [makeUser],
  )

  const logout = useCallback(() => {
    setUser(null)
    setCart([])
  }, [])

  const notify = useCallback<AppState['notify']>((n) => {
    setNotifications((prev) => [
      { ...n, id: uid('n_'), time: 'just now', read: false },
      ...prev,
    ])
  }, [])

  const markAllRead = useCallback(
    () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true }))),
    [],
  )
  const markRead = useCallback(
    (id: string) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n))),
    [],
  )

  const toggleFavorite = useCallback(
    (id: string) =>
      setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id])),
    [],
  )

  const addToCart = useCallback((itemId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((l) => l.itemId === itemId)
      if (existing) return prev.map((l) => (l.itemId === itemId ? { ...l, qty: l.qty + qty } : l))
      return [...prev, { itemId, qty }]
    })
  }, [])

  const setCartQty = useCallback((itemId: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => l.itemId !== itemId)
        : prev.map((l) => (l.itemId === itemId ? { ...l, qty } : l)),
    )
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const setChefProfile = useCallback((p: ChefProfileData) => setChefProfileState(p), [])
  const setHasOnboarded = useCallback((v: boolean) => setHasOnboardedState(v), [])

  const value = useMemo<AppState>(
    () => ({
      user,
      notifications,
      favorites,
      cart,
      chefProfile,
      hasOnboarded,
      login,
      signup,
      logout,
      notify,
      markAllRead,
      markRead,
      toggleFavorite,
      addToCart,
      setCartQty,
      clearCart,
      setChefProfile,
      setHasOnboarded,
    }),
    [
      user,
      notifications,
      favorites,
      cart,
      chefProfile,
      hasOnboarded,
      login,
      signup,
      logout,
      notify,
      markAllRead,
      markRead,
      toggleFavorite,
      addToCart,
      setCartQty,
      clearCart,
      setChefProfile,
      setHasOnboarded,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
