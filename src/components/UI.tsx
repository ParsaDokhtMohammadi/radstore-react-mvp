import { Link } from 'react-router-dom'
import { ArrowUpLeft, Heart, ShoppingBag } from 'lucide-react'
import { toast } from 'react-toastify'
import type { Product } from '../types/product'
import {
  money,
  number,
  pct,
  price,
  toggleFav,
  useShop,
} from '../services/store'
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="راد، صفحه اصلی">
      <svg
        width="37"
        height="32"
        viewBox="0 0 40 34"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M1 30 16 4h8L9 30zm13 0L29 4h9L23 30zm13 0 6-10 6 10z" />
      </svg>
      <strong>
        راد<span>استور</span>
      </strong>
    </Link>
  )
}
export function Empty({
  title = 'محصولی پیدا نشد',
  action = 'مشاهده فروشگاه',
  to = '/shop',
}: {
  title?: string
  action?: string
  to?: string
}) {
  return (
    <div className="empty">
      <ShoppingBag />
      <h2>{title}</h2>
      <Link className="btn" to={to}>
        {action} <ArrowUpLeft size={17} />
      </Link>
    </div>
  )
}
export function Card({ p }: { p: Product }) {
  const fav = useShop((s) =>
    (s.db.favorites[s.db.session ?? 'guest'] ?? []).includes(p.id),
  )
  return (
    <article className="product-card">
      <div className="card-photo">
        <Link to={'/product/' + p.slug}>
          <img loading="lazy" src={p.images[0]} alt={p.name} />
        </Link>
        <button
          className={'heart ' + (fav ? 'active' : '')}
          aria-label={fav ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          onClick={() => {
            toggleFav(p.id)
            toast.success(
              fav ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد',
            )
          }}
        >
          <Heart size={17} fill={fav ? 'currentColor' : 'none'} />
        </button>
        {pct(p) > 0 && <b className="discount">{number(pct(p))}٪</b>}
      </div>
      <small>{p.brand}</small>
      <Link to={'/product/' + p.slug}>
        <h3>{p.name}</h3>
      </Link>
      <strong>{money(price(p))}</strong>{' '}
      {p.salePrice && <del>{number(p.price)}</del>}
    </article>
  )
}
export function Grid({ list }: { list: Product[] }) {
  return (
    <div className="product-grid">
      {list.map((p) => (
        <Card p={p} key={p.id} />
      ))}
    </div>
  )
}
export function SectionHead({
  label,
  title,
  to,
}: {
  label: string
  title: string
  to?: string
}) {
  return (
    <div className="section-head">
      <div>
        <div className="eyebrow">
          <i />
          {label}
        </div>
        <h2>{title}</h2>
      </div>
      {to && (
        <Link className="textlink" to={to}>
          مشاهده همه <ArrowUpLeft size={17} />
        </Link>
      )}
    </div>
  )
}
export const disclaimer =
  'این وب‌سایت صرفاً یک پروژه نمونه‌کار است که جهت نمایش امکانات و سهولت استفاده کاربران، بدون نیاز به بک‌اند طراحی شده است.'
