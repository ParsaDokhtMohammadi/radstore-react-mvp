import { create } from 'zustand'
import raw from '../data/products.json'
import demo from '../data/demo.json'
import type { Product } from '../types/product'
export const products: Product[] = raw as Product[]
export const number = (n: number) => n.toLocaleString('fa-IR')
export const money = (n: number) => number(n) + ' تومان'
export const digits = (s: string) =>
  s
    .replace(/[۰-۹]/g, (c) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(c)))
    .replace(/[٠-٩]/g, (c) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)))
export const phone = (s: string) =>
  digits(s)
    .replace(/[\s()-]/g, '')
    .replace(/^(?:\+98|0098|98)(9\d{9})$/, '0$1')
export type Address = (typeof demo.addresses)[number]
export type User = typeof demo
export type Item = { pid: string; color: string; size: string; qty: number }
export type Line = Item & {
  name: string
  image: string
  price: number
  paid: number
}
export type Order = {
  id: string
  uid: string
  date: string
  status: string
  lines: Line[]
  address: Address
  shipping: number
  delivery: string
  total: number
  method: string
  transaction: string
}
export const statuses = [
  'در انتظار پردازش',
  'در حال آماده‌سازی',
  'ارسال شده',
  'تحویل داده شده',
  'لغو شده',
]
export const key = (i: Omit<Item, 'qty'>) =>
  JSON.stringify([i.pid, i.color, i.size])
export const prod = (id: string) => products.find((p) => p.id === id)!
export const price = (p: Product) => p.salePrice ?? p.price
export const pct = (p: Product) => Math.round(100 * (1 - price(p) / p.price))
export const makeLine = (i: Item): Line => {
  const p = prod(i.pid)
  return {
    ...i,
    name: p.name,
    image: p.images[0],
    price: p.price,
    paid: price(p),
  }
}
export type DB = {
  version: 1
  session: string | null
  users: User[]
  cart: Item[]
  orders: Order[]
  favorites: Record<string, string[]>
  recent: Record<string, string[]>
  inventory: Record<string, number>
  subscriptions: string[]
}
function seed(): DB {
  const inventory: Record<string, number> = {}
  for (const p of products)
    for (const v of p.variants) inventory[key({ pid: p.id, ...v })] = v.stock
  const orders = products.slice(0, 2).map((p, i) => {
    const v = p.variants[0],
      line = makeLine({ pid: p.id, ...v, qty: 1 })
    return {
      id: String(14050121 + i),
      uid: 'demo',
      status: statuses[i ? 1 : 3],
      date: i ? '2026-11-25' : '2026-10-12',
      lines: [line],
      address: demo.addresses[0],
      shipping: 0,
      delivery: 'ارسال استاندارد',
      total: line.paid,
      method: i ? 'ترب‌پی' : 'اسنپ‌پی',
      transaction: 'DEMO-210' + i,
    }
  })
  return {
    version: 1,
    session: null,
    users: [structuredClone(demo)],
    cart: [],
    orders,
    inventory,
    favorites: { demo: products.slice(2, 5).map((p) => p.id) },
    recent: {},
    subscriptions: [],
  }
}
const storageKey = 'rad.store.v1'
function validLists(value: Record<string, string[]>) {
  return (
    value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    Object.values(value).every(
      (list) =>
        Array.isArray(list) &&
        list.every((id) => typeof id === 'string' && prod(id)),
    )
  )
}
function validAddress(a: Address) {
  return (
    a &&
    Object.keys(demo.addresses[0]).every(
      (k) => typeof a[k as keyof Address] === 'string',
    )
  )
}
function read(): DB {
  try {
    const x = JSON.parse(
      localStorage.getItem(storageKey) || 'null',
    ) as DB | null
    if (
      x?.version === 1 &&
      Array.isArray(x.users) &&
      x.users.every(
        (u) =>
          typeof u.id === 'string' &&
          typeof u.phone === 'string' &&
          Array.isArray(u.addresses) &&
          u.addresses.every(validAddress),
      ) &&
      Array.isArray(x.cart) &&
      x.cart.every(
        (i) => prod(i.pid) && Number.isInteger(i.qty) && i.qty > 0,
      ) &&
      Array.isArray(x.orders) &&
      x.orders.every(
        (o) =>
          typeof o.id === 'string' &&
          Array.isArray(o.lines) &&
          o.lines.every(
            (l) =>
              typeof l.name === 'string' &&
              Number.isFinite(l.paid) &&
              Number.isInteger(l.qty),
          ) &&
          validAddress(o.address) &&
          Number.isFinite(o.total),
      ) &&
      x.inventory &&
      typeof x.inventory === 'object' &&
      Object.values(x.inventory).every((q) => Number.isInteger(q) && q >= 0) &&
      validLists(x.favorites) &&
      validLists(x.recent) &&
      Array.isArray(x.subscriptions)
    )
      return x
  } catch {
    /* Restore the seed if storage is unavailable or malformed. */
  }
  const initial = seed()
  try {
    localStorage.setItem(storageKey, JSON.stringify(initial))
  } catch {
    /* Private browsing may disable persistence. */
  }
  return initial
}
const save = (d: DB) => localStorage.setItem(storageKey, JSON.stringify(d))
const initial = read()

export const useShop = create<{
  db: DB
  update: (fn: (d: DB) => void) => void
  reset: () => void
}>((set) => ({
  db: initial,
  update(fn) {
    set(() => {
      const d = read()
      fn(d)
      save(d)
      return { db: d }
    })
  },
  reset() {
    const d = seed()
    save(d)
    set({ db: d })
  },
}))
window.addEventListener('storage', (e) => {
  if (e.key === storageKey) useShop.setState({ db: read() })
})
export const userOf = (d: DB) => d.users.find((u) => u.id === d.session)
export const toggleFav = (id: string) =>
  useShop.getState().update((d) => {
    const u = d.session ?? 'guest',
      list = d.favorites[u] ?? []
    d.favorites[u] = list.includes(id)
      ? list.filter((v) => v !== id)
      : [...list, id]
  })
export const add = (i: Item) =>
  useShop.getState().update((d) => {
    const existing = d.cart.find((x) => key(x) === key(i))
    if (
      i.qty < 1 ||
      !Number.isInteger(i.qty) ||
      (existing?.qty ?? 0) + i.qty > (d.inventory[key(i)] ?? 0)
    )
      throw Error('موجودی این ترکیب کافی نیست.')
    if (existing) existing.qty += i.qty
    else d.cart.push(i)
  })
export const shippingFee = (total: number, fast: boolean) =>
  fast ? 95000 : total >= 3000000 ? 0 : 55000
export async function purchase(
  address: Address,
  fast: boolean,
  method: string,
) {
  const commit = () => {
    const id =
      Date.now().toString() + crypto.getRandomValues(new Uint8Array(1))[0]
    useShop.getState().update((d) => {
      if (
        !d.session ||
        !userOf(d)?.addresses.some((a) => a.id === address.id) ||
        !d.cart.length
      )
        throw Error('سبد خرید خالی است.')
      for (const i of d.cart) {
        if ((d.inventory[key(i)] ?? 0) < i.qty)
          throw Error('موجودی محصول کافی نیست.')
        d.inventory[key(i)] -= i.qty
      }
      const lines = d.cart.map(makeLine),
        subtotal = lines.reduce((s, l) => s + l.paid * l.qty, 0),
        shipping = shippingFee(subtotal, fast)
      d.orders.unshift({
        id,
        uid: d.session,
        date: new Date().toISOString(),
        status: statuses[0],
        lines,
        address: { ...address },
        delivery: fast ? 'ارسال سریع' : 'ارسال استاندارد',
        shipping,
        total: subtotal + shipping,
        method,
        transaction: crypto.randomUUID(),
      })
      d.cart = []
    })
    return id
  }
  return navigator.locks
    ? navigator.locks.request(storageKey + '-checkout', commit)
    : commit()
}
