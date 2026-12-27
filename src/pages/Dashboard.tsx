import { Modal } from '../components/ModalHost'
import { useState } from 'react'
import { Link, NavLink, useParams, useNavigate } from 'react-router-dom'
import {
  CheckCircle2,
  Truck,
  LayoutDashboard,
  Package,
  Wallet,
  Contact,
  MapPin,
  Heart,
  LogOut,
  RotateCcw,
} from 'lucide-react'
import { toast } from 'react-toastify'
import {
  useShop,
  userOf,
  products,
  statuses,
  money,
  number,
  key,
} from '../services/store'
import type { Address, Order } from '../services/store'
import { Grid, Empty } from '../components/UI'
import AddressForm from '../components/AddressForm'
const navs = [
  ['', 'پیشخوان', LayoutDashboard],
  ['orders', 'سفارش‌های من', Package],
  ['payments', 'تاریخچه پرداخت‌ها', Wallet],
  ['profile', 'اطلاعات حساب کاربری', Contact],
  ['addresses', 'آدرس‌های من', MapPin],
  ['favorites', 'علاقه‌مندی‌ها', Heart],
] as const
const date = (v: string) => new Date(v).toLocaleDateString('fa-IR')
export function Favorites() {
  const db = useShop((s) => s.db),
    ids = db.favorites[db.session ?? 'guest'] ?? []
  return ids.length ? (
    <Grid list={products.filter((p) => ids.includes(p.id))} />
  ) : (
    <Empty title="هنوز محصولی ذخیره نکرده‌اید" />
  )
}
function Orders({ list }: { list: Order[] }) {
  return (
    <div className="stack">
      {list.length ? (
        list.map((o) => (
          <div key={o.id} className="box order-row">
            <div>
              <small>
                {date(o.date)} · {o.status}
              </small>
              <h3>سفارش {number(Number(o.id)).replaceAll('٬', '')}</h3>
              <p>{o.lines.map((l) => l.name).join('، ')}</p>
            </div>
            <div>
              <b>{money(o.total)}</b>
              <Link className="textlink" to={'/dashboard/orders/' + o.id}>
                جزئیات سفارش ←
              </Link>
            </div>
          </div>
        ))
      ) : (
        <Empty title="سفارشی برای نمایش وجود ندارد" />
      )}
    </div>
  )
}
export function OrderDetail({
  confirmation = false,
}: {
  confirmation?: boolean
}) {
  const { id } = useParams(),
    db = useShop((s) => s.db),
    o = db.orders.find((x) => x.id === id && x.uid === db.session)
  if (!o)
    return (
      <Empty
        title="سفارش پیدا نشد"
        to="/dashboard/orders"
        action="سفارش‌های من"
      />
    )
  return (
    <div className="wrap page narrow">
      <div className="eyebrow">
        <CheckCircle2 /> {confirmation ? 'سفارش با موفقیت ثبت شد' : 'پیگیری سفارش'}
      </div>
      <h1>{confirmation ? 'سفارش شما ثبت شد' : 'جزئیات سفارش'}</h1>
      <div className="box stack">
        <div className="row">
          <b>شماره سفارش</b>
          <span>{o.id}</span>
        </div>
        <div className="row">
          <b>تاریخ ثبت</b>
          {date(o.date)}
        </div>
        {o.lines.map((l) => (
          <div className="cart-line" key={key(l)}>
            <img alt={l.name} src={l.image} />
            <div>
              <b>{l.name}</b>
              <p>
                {l.color} · {l.size} · {number(l.qty)} عدد
              </p>
            </div>
            <strong>{money(l.paid * l.qty)}</strong>
          </div>
        ))}
        <p>
          {o.address.receiver} · {o.address.province}، {o.address.city}،{' '}
          {o.address.street}، پلاک {o.address.building}، واحد{' '}
          {o.address.unit || '—'} · کد پستی {o.address.postal}
        </p>
        {[
          ['روش پرداخت', o.method],
          ['روش ارسال', o.delivery],
          [
            'جمع کالاها',
            money(o.lines.reduce((a, l) => a + l.price * l.qty, 0)),
          ],
          [
            'تخفیف',
            money(o.lines.reduce((a, l) => a + (l.price - l.paid) * l.qty, 0)),
          ],
          ['هزینه ارسال', money(o.shipping)],
          ['مبلغ نهایی', money(o.total)],
        ].map(([t, v]) => (
          <div className="row" key={t}>
            <span>{t}</span>
            <b>{v}</b>
          </div>
        ))}
      </div>
      <div className="box">
        <h2>
          <Truck /> روند سفارش
        </h2>
        <div className="timeline">
          {(o.status === statuses[4]
            ? [statuses[4]]
            : statuses.slice(0, 4)
          ).map((s, i) => (
            <span
              className={i <= statuses.indexOf(o.status) ? 'done' : ''}
              key={s}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
      <Link className="btn" to="/dashboard/orders">
        سفارش‌های من
      </Link>
    </div>
  )
}
export default function Dashboard() {
  const { section = '' } = useParams(),
    { db, update, reset } = useShop(),
    u = userOf(db)!,
    nav = useNavigate(),
    [modal, M] = useState(''),
    [edit, E] = useState<Address | undefined>(),
    [filter, F] = useState('')
  const orders = db.orders.filter((o) => o.uid === u.id),
    title = navs.find((n) => n[0] === section)?.[1]
  if (!title) return <Empty title="صفحه پیدا نشد" />
  function profile(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    update((d) =>
      Object.assign(userOf(d)!, {
        first: String(fd.get('first')).trim(),
        last: String(fd.get('last')).trim(),
        email: String(fd.get('email')).trim(),
      }),
    )
    toast.success('اطلاعات حساب ذخیره شد')
  }
  return (
    <div className="wrap page">
      <div className="eyebrow">
        <i /> حساب کاربری
      </div>
      <h1>{title}</h1>
      <div className="shop-layout">
        <aside className="box dash-nav">
          {navs.map(([s, t, I]) => (
            <NavLink end key={s} to={'/dashboard' + (s ? '/' + s : '')}>
              <I size={17} />
              {t}
            </NavLink>
          ))}
          <button onClick={() => M('logout')}>
            <LogOut size={17} />
            خروج از حساب
          </button>
          {u.id === 'demo' && (
            <button onClick={() => M('reset')}>
              <RotateCcw size={17} />
              بازنشانی داده‌های فروشگاه
            </button>
          )}
        </aside>
        <section className="stack">
          {section === '' ? (
            <>
              <h2>{u.first || 'دوست عزیز'}، خوش آمدی</h2>
              <div className="stats">
                {[
                  ['کل سفارش‌ها', number(orders.length)],
                  [
                    'سفارش‌های فعال',
                    number(
                      orders.filter((o) => statuses.indexOf(o.status) < 3)
                        .length,
                    ),
                  ],
                  [
                    'تکمیل‌شده',
                    number(
                      orders.filter((o) => o.status === statuses[3]).length,
                    ),
                  ],
                  [
                    'مجموع خرید',
                    money(
                      orders
                        .filter((o) => o.status !== statuses[4])
                        .reduce((a, o) => a + o.total, 0),
                    ),
                  ],
                ].map(([t, v]) => (
                  <div className="box" key={t}>
                    <small>{t}</small>
                    <h3>{v}</h3>
                  </div>
                ))}
              </div>
              <h2>سفارش‌های اخیر</h2>
              <Orders list={orders.slice(0, 3)} />
              <Link className="textlink" to="/dashboard/addresses">
                مدیریت آدرس‌ها ←
              </Link>
            </>
          ) : section === 'orders' ? (
            <>
              <label>
                وضعیت سفارش
                <select value={filter} onChange={(e) => F(e.target.value)}>
                  <option value="">همه وضعیت‌ها</option>
                  {statuses.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <Orders
                list={orders.filter((o) => !filter || o.status === filter)}
              />
            </>
          ) : section === 'payments' ? (
            orders.length ? (
              orders.map((o) => (
                <div className="box" key={o.id}>
                  <div className="row">
                    <h3>{money(o.total)}</h3>
                    <b>موفق</b>
                  </div>
                  <p>
                    {date(o.date)} · {o.method}
                  </p>
                  <small>
                    شناسه تراکنش <bdi>{o.transaction.replace(/^DEMO-/, 'RAD-')}</bdi>
                  </small>
                  <Link className="textlink" to={'/dashboard/orders/' + o.id}>
                    سفارش {o.id}
                  </Link>
                </div>
              ))
            ) : (
              <Empty title="هنوز پرداختی ثبت نشده است" />
            )
          ) : section === 'profile' ? (
            <form className="box form-grid" onSubmit={profile}>
              {[
                ['first', 'نام', u.first],
                ['last', 'نام خانوادگی', u.last],
                ['email', 'ایمیل', u.email],
              ].map(([n, t, v]) => (
                <label key={n}>
                  {t}
                  <input
                    name={n}
                    type={n === 'email' ? 'email' : 'text'}
                    defaultValue={v}
                    required
                  />
                </label>
              ))}
              <label>
                شماره موبایل
                <input readOnly value={u.phone} />
              </label>
              <button className="btn red span2">ذخیره تغییرات</button>
            </form>
          ) : section === 'favorites' ? (
            <Favorites />
          ) : (
            <>
              <button
                className="btn"
                onClick={() => {
                  E(undefined)
                  M('address')
                }}
              >
                افزودن آدرس جدید
              </button>
              {u.addresses.map((a) => (
                <div className="box" key={a.id}>
                  <h3>
                    {a.receiver}
                    {u.defaultAddress === a.id ? ' · پیش‌فرض' : ''}
                  </h3>
                  <p>
                    {a.province}، {a.city}، {a.street}، پلاک {a.building}، واحد{' '}
                    {a.unit || '—'}
                  </p>
                  <small>
                    {a.phone} · {a.postal}
                  </small>
                  <div className="options">
                    <button
                      onClick={() => {
                        E(a)
                        M('address')
                      }}
                    >
                      ویرایش
                    </button>
                    <button
                      onClick={() => {
                        E(a)
                        M('delete')
                      }}
                    >
                      حذف
                    </button>
                    {u.defaultAddress !== a.id && (
                      <button
                        onClick={() =>
                          update((d) => {
                            userOf(d)!.defaultAddress = a.id
                          })
                        }
                      >
                        انتخاب پیش‌فرض
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </>
          )}
        </section>
      </div>
      {modal && (
        <Modal
          title={modal === 'address' ? 'مشخصات آدرس' : 'تأیید عملیات'}
          close={() => M('')}
        >
          {modal === 'address' ? (
            <AddressForm address={edit} done={() => M('')} />
          ) : (
            <>
              <p>
                {modal === 'logout'
                  ? 'از حساب کاربری خارج می‌شوید؟'
                  : modal === 'delete'
                    ? 'این آدرس حذف شود؟'
                    : 'همه داده‌های فروشگاه در این مرورگر حذف می‌شوند و داده‌های اولیه جایگزین خواهند شد.'}
              </p>
              <div className="actions">
                <button
                  className="btn red"
                  onClick={() => {
                    M('')
                    if (modal === 'logout') {
                      update((d) => {
                        d.session = null
                      })
                      nav('/')
                    } else if (modal === 'reset') {
                      reset()
                      nav('/login')
                    } else
                      update((d) => {
                        const user = userOf(d)!
                        user.addresses = user.addresses.filter(
                          (a) => a.id !== edit?.id,
                        )
                        if (user.defaultAddress === edit?.id)
                          user.defaultAddress = user.addresses[0]?.id || ''
                      })
                  }}
                >
                  تأیید
                </button>
                <button className="btn" onClick={() => M('')}>
                  انصراف
                </button>
              </div>
            </>
          )}
        </Modal>
      )}
    </div>
  )
}
