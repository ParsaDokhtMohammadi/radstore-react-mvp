import { Modal } from '../components/ModalHost'
import { useState } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import {
  products,
  price,
  pct,
  useShop,
  key,
  money,
  number,
} from '../services/store'
import { Grid, Empty } from '../components/UI'
const sortOptions = [
  ['new', 'جدیدترین'],
  ['best', 'پرفروش‌ترین'],
  ['low', 'ارزان‌ترین'],
  ['high', 'گران‌ترین'],
  ['discount', 'بیشترین تخفیف'],
  ['rating', 'محبوب‌ترین'],
]
export default function Shop() {
  const [params, set] = useSearchParams(),
    route = useParams(),
    [drawer, open] = useState(false),
    db = useShop((s) => s.db)
  const get = (k: string) =>
    params.get(k) ?? (k === 'category' ? (route.category ?? '') : '')
  function change(k: string, v: string) {
    const s = new URLSearchParams(params)
    if (v) s.set(k, v)
    else s.delete(k)
    if (k !== 'page') s.delete('page')
    set(s, { replace: true })
  }
  const distinct = (v: string[]) => [...new Set(v)]
  const fields: [string, string, string[]][] = [
    ['category', 'دسته‌بندی', distinct(products.map((p) => p.category))],
    ['sub', 'نوع محصول', distinct(products.map((p) => p.subcategory))],
    ['brand', 'برند', distinct(products.map((p) => p.brand))],
    [
      'color',
      'رنگ',
      distinct(products.flatMap((p) => p.colors.map((c) => c.name))),
    ],
    ['size', 'سایز', distinct(products.flatMap((p) => p.sizes))],
  ]
  const filters = (
    <div className="stack">
      {fields.map(([k, label, options]) => (
        <label key={k}>
          {label}
          <select value={get(k)} onChange={(e) => change(k, e.target.value)}>
            <option value="">همه</option>
            {options.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
      ))}
      <div className="two">
        {[
          ['min', 'از قیمت'],
          ['max', 'تا قیمت'],
        ].map(([k, t]) => (
          <label key={k}>
            {t}
            <input
              aria-label={t}
              type="number"
              min="0"
              placeholder="تومان"
              value={get(k)}
              onChange={(e) => change(k, e.target.value)}
            />
          </label>
        ))}
      </div>
      {[
        ['stock', 'فقط کالاهای موجود'],
        ['discount', 'محصولات تخفیف‌دار'],
      ].map(([k, t]) => (
        <label className="check" key={k}>
          <input
            type="checkbox"
            checked={get(k) === '1'}
            onChange={(e) => change(k, e.target.checked ? '1' : '')}
          />
          {t}
        </label>
      ))}
    </div>
  )
  const list = products.filter(
    (p) =>
      fields.every(
        ([k]) =>
          !get(k) ||
          (k === 'category'
            ? p.category === get(k) || p.subcategory === get(k)
            : k === 'sub'
              ? p.subcategory === get(k)
              : k === 'brand'
                ? p.brand === get(k)
                : k === 'color'
                  ? p.colors.some((c) => c.name === get(k))
                  : p.sizes.includes(get(k))),
      ) &&
      (!get('q') ||
        (p.name + ' ' + p.brand + ' ' + p.subcategory).includes(
          get('q').trim(),
        )) &&
      (!get('discount') || pct(p) > 0) &&
      (!get('stock') ||
        p.variants.some(
          (v) =>
            (!get('color') || v.color === get('color')) &&
            (!get('size') || v.size === get('size')) &&
            db.inventory[key({ pid: p.id, ...v })] > 0,
        )) &&
      price(p) >= Number(get('min') || 0) &&
      price(p) <= Number(get('max') || Infinity),
  )
  const sort = get('sort')
  list.sort((a, b) =>
    sort === 'low'
      ? price(a) - price(b)
      : sort === 'high'
        ? price(b) - price(a)
        : sort === 'discount'
          ? pct(b) - pct(a)
          : sort === 'rating'
            ? b.rating - a.rating
            : sort === 'best'
              ? Number(b.bestSeller) - Number(a.bestSeller) ||
                b.reviewCount - a.reviewCount
              : Number(b.newArrival) - Number(a.newArrival),
  )
  const active = [...params].filter(([k]) => !['page', 'sort'].includes(k)),
    limit = 12 * Math.max(1, Number(get('page')) || 1)
  if (route.category) {
    const search = new URLSearchParams(params)
    search.set('category', route.category)
    return <Navigate replace to={'/shop?' + search} />
  }
  return (
    <div className="wrap page">
      <div className="eyebrow">
        <i /> کاتالوگ راد
      </div>
      <h1>
        {get('q')
          ? 'نتایج جستجو'
          : get('category') || (get('discount') ? 'فروش ویژه' : 'فروشگاه')}
      </h1>
      <div className="shop-layout">
        <aside className="box desktop-filter">
          <h2>فیلتر محصولات</h2>
          {filters}
        </aside>
        <section>
          <div className="shop-bar">
            <div className="inline-form">
              <Search size={18} />
              <input
                aria-label="جستجوی محصول"
                placeholder="جستجوی محصول…"
                value={get('q')}
                onChange={(e) => change('q', e.target.value)}
              />
            </div>
            <button
              className="mobile-only"
              onClick={() => open(true)}
              aria-label="فیلترها"
            >
              <SlidersHorizontal />
            </button>
            <select
              aria-label="مرتب‌سازی"
              value={sort || 'new'}
              onChange={(e) => change('sort', e.target.value)}
            >
              {sortOptions.map(([k, t]) => (
                <option value={k} key={k}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div className="chips">
            <small>{number(list.length)} محصول</small>
            {active.map(([k, v]) => (
              <button onClick={() => change(k, '')} key={k}>
                {k === 'discount'
                  ? 'تخفیف‌دار'
                  : k === 'stock'
                    ? 'موجود'
                    : k === 'min' || k === 'max'
                      ? money(+v)
                      : v}
                <X size={12} />
              </button>
            ))}
            {active.length > 0 && (
              <button onClick={() => set({})}>حذف فیلترها</button>
            )}
          </div>
          {list.length ? <Grid list={list.slice(0, limit)} /> : <Empty />}
          {limit < list.length && (
            <button
              className="btn center"
              onClick={() => change('page', String(limit / 12 + 1))}
            >
              نمایش بیشتر
            </button>
          )}
        </section>
      </div>
      {drawer && (
        <Modal close={() => open(false)} title="فیلتر محصولات">
          {filters}
          <button className="btn red" onClick={() => open(false)}>
            نمایش نتایج
          </button>
        </Modal>
      )}
    </div>
  )
}
