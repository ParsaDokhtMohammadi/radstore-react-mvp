import { Modal } from '../components/ModalHost'
import reviews from '../data/reviews.json'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Heart,
  Star,
  Maximize2,
  ShoppingBag,
  Ruler,
  Minus,
  Plus,
} from 'lucide-react'
import { toast } from 'react-toastify'
import {
  products,
  number,
  money,
  price,
  key,
  add,
  useShop,
  toggleFav,
} from '../services/store'
import { Empty, Grid, SectionHead } from '../components/UI'
export default function ProductPage() {
  const { slug } = useParams(),
    p = products.find((x) => x.slug === slug)
  return p ? <Detail key={p.id} p={p} /> : <Empty title="محصول پیدا نشد" />
}
function Detail({ p }: { p: (typeof products)[number] }) {
  const { db, update } = useShop(),
    uid = db.session ?? 'guest',
    [img, I] = useState(0),
    [color, C] = useState(''),
    [size, S] = useState(''),
    [qty, Q] = useState(1),
    [modal, M] = useState('')
  const stock = db.inventory[key({ pid: p.id, color, size })] ?? 0,
    fav = (db.favorites[uid] ?? []).includes(p.id)
  useEffect(() => {
    update((d) => {
      d.recent[uid] = [
        p.id,
        ...(d.recent[uid] ?? []).filter((v) => v !== p.id),
      ].slice(0, 12)
    })
  }, [p.id, uid, update])
  return (
    <div className="wrap page">
      <div className="crumb">
        <Link to="/shop">فروشگاه</Link> / {p.category} / {p.name}
      </div>
      <div className="detail">
        <div>
          <button
            className="main-photo"
            onClick={() => M('zoom')}
            aria-label="بزرگ‌نمایی عکس"
          >
            <img src={p.images[img]} alt={p.name} />
            <Maximize2 />
          </button>
          <div className="thumbs">
            {p.images.map((v, i) => (
              <button
                className={img === i ? 'chosen' : ''}
                key={v}
                onClick={() => I(i)}
              >
                <img src={v} alt={'نمای ' + number(i + 1)} />
              </button>
            ))}
          </div>
        </div>
        <section className="detail-copy">
          <div className="eyebrow">
            <i />
            {p.brand}
          </div>
          <h1>{p.name}</h1>
          <small>
            <Star size={15} /> {number(p.rating)} ({number(p.reviewCount)} نظر)
          </small>
          <p>{p.description}</p>
          <h2>
            {money(price(p))} {p.salePrice && <del>{money(p.price)}</del>}
          </h2>
          <h3>انتخاب رنگ {color && ' / ' + color}</h3>
          <div className="options">
            {p.colors.map((c) => (
              <button
                key={c.name}
                className={color === c.name ? 'chosen' : ''}
                onClick={() => {
                  C(c.name)
                  Q(1)
                }}
              >
                <i style={{ background: c.hex }} />
                {c.name}
              </button>
            ))}
          </div>
          <div className="row">
            <h3>انتخاب سایز</h3>
            <button onClick={() => M('guide')}>
              <Ruler size={16} /> راهنمای سایز
            </button>
          </div>
          <div className="options">
            {p.sizes.map((v) => (
              <button
                key={v}
                className={size === v ? 'chosen' : ''}
                disabled={
                  !!color && !db.inventory[key({ pid: p.id, color, size: v })]
                }
                onClick={() => {
                  S(v)
                  Q(1)
                }}
              >
                {v}
              </button>
            ))}
          </div>
          <p>
            {color && size
              ? stock
                ? 'موجودی: ' + number(stock) + ' عدد'
                : 'ناموجود'
              : 'ابتدا رنگ و سایز را انتخاب کنید.'}
          </p>
          <div className="actions">
            <div className="stepper">
              <button
                aria-label="افزایش تعداد"
                disabled={qty >= stock}
                onClick={() => Q(qty + 1)}
              >
                <Plus />
              </button>
              {number(qty)}
              <button
                aria-label="کاهش تعداد"
                disabled={qty <= 1}
                onClick={() => Q(qty - 1)}
              >
                <Minus />
              </button>
            </div>
            <button
              className="btn red"
              disabled={!!color && !!size && !stock}
              onClick={() => {
                if (!color || !size)
                  return void toast.info('لطفاً رنگ و سایز را انتخاب کنید')
                try {
                  add({ pid: p.id, color, size, qty })
                  toast.success('به سبد خرید اضافه شد')
                } catch {
                  toast.error('تعداد انتخابی از موجودی بیشتر است')
                }
              }}
            >
              <ShoppingBag size={18} /> افزودن به سبد خرید
            </button>
            <button
              className="btn"
              aria-label="علاقه‌مندی"
              onClick={() => {
                toggleFav(p.id)
                toast.info(
                  fav ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد',
                )
              }}
            >
              <Heart fill={fav ? 'currentColor' : 'none'} />
            </button>
          </div>
        </section>
      </div>
      <div className="info-panels">
        <details open>
          <summary>مشخصات محصول</summary>
          {Object.entries(p.specs).map(([k, v]) => (
            <div className="row" key={k}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
        </details>
        <details>
          <summary>اطلاعات ارسال</summary>
          <p>
            ارسال استاندارد طی ۳ تا ۵ روز کاری. سفارش‌های بالای سه میلیون تومان
            با ارسال استاندارد رایگان هستند.
          </p>
        </details>
        <details>
          <summary>دیدگاه خریداران</summary>
          {[0, 1].map((offset) => {
            const r = reviews[(products.indexOf(p) + offset) % reviews.length]
            return (
              <div className="review" key={r.name}>
                <b>{r.name} · دیدگاه نمونه</b>
                <p>{r.text}</p>
              </div>
            )
          })}
        </details>
      </div>
      <SectionHead title="محصولات مرتبط" label="انتخاب‌های مشابه" />
      <Grid
        list={products
          .filter((v) => v.category === p.category && v.id !== p.id)
          .slice(0, 4)}
      />
      {(db.recent[uid] ?? []).length > 1 && (
        <>
          <SectionHead title="بازدیدهای اخیر" label="تاریخچه شما" />
          <Grid
            list={(db.recent[uid] ?? [])
              .filter((v) => v !== p.id)
              .slice(0, 4)
              .map((id) => products.find((x) => x.id === id)!)
              .filter(Boolean)}
          />
        </>
      )}
      {modal && (
        <Modal
          title={modal === 'zoom' ? p.name : 'راهنمای سایز'}
          close={() => M('')}
        >
          {modal === 'zoom' ? (
            <img src={p.images[img]} alt={p.name} />
          ) : (
            <>
              <p>
                اندازه‌ها تقریبی هستند. برای انتخاب دقیق، اندازه یک محصول مشابه
                را مقایسه کنید.
              </p>
              {p.sizes.map((v, i) => (
                <div className="row" key={v}>
                  <b>{v}</b>
                  <span>
                    {p.category === 'کفش'
                      ? 'طول پا ' + number(24 + i * 0.6) + ' سانتی‌متر'
                      : /^[SMLX]+$/.test(v)
                        ? 'دور سینه تقریبی ' + number(90 + i * 6) + ' سانتی‌متر'
                        : 'سایز درج‌شده روی محصول'}
                  </span>
                </div>
              ))}
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
