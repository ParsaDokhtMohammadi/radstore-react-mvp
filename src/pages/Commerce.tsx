import { Modal } from '../components/ModalHost'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  Check,
  MapPin,
  Truck,
  Wallet,
} from 'lucide-react'
import { toast } from 'react-toastify'
import { Empty } from '../components/UI'
import AddressForm from '../components/AddressForm'
import {
  useShop,
  userOf,
  key,
  makeLine,
  money,
  number,
  shippingFee,
  purchase,
} from '../services/store'
const methods = [
  { id: 'اسنپ‌پی', img: 'snapppay' },
  { id: 'ترب‌پی', img: 'torobpay' },
]
export default function Commerce({ checkout = false }: { checkout?: boolean }) {
  const { db, update } = useShop(),
    u = userOf(db),
    nav = useNavigate(),
    [fast, F] = useState(false),
    [address, A] = useState(u?.defaultAddress || ''),
    [method, M] = useState(methods[0].id),
    [edit, E] = useState(false),
    [review, R] = useState(false)
  const lines = db.cart.map(makeLine),
    subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0),
    paid = lines.reduce((s, l) => s + l.paid * l.qty, 0),
    shipping = shippingFee(paid, fast),
    selected = u?.addresses.find((a) => a.id === address)
  if (!lines.length) return <Empty title="سبد خرید شما خالی است" />
  const total = (
    <div className="box totals">
      <h2>خلاصه سفارش</h2>
      {[
        ['جمع کالاها', money(subtotal)],
        ['تخفیف سفارش', money(subtotal - paid)],
        ['هزینه ارسال', shipping ? money(shipping) : 'رایگان'],
      ].map(([t, v]) => (
        <div className="row" key={t}>
          <span>{t}</span>
          <b>{v}</b>
        </div>
      ))}
      <div className="row final-total">
        <strong>مبلغ نهایی</strong>
        <strong>{money(paid + shipping)}</strong>
      </div>
      {checkout ? (
        <button
          className="btn red wide"
          onClick={() => {
            if (!selected)
              return void toast.error('ابتدا آدرس تحویل را ثبت کنید')
            R(true)
          }}
        >
          بازبینی سفارش <ArrowLeft size={16} />
        </button>
      ) : (
        <Link className="btn red wide" to="/checkout">
          ادامه و تسویه حساب <ArrowLeft size={16} />
        </Link>
      )}
    </div>
  )
  return (
    <div className="wrap page">
      <div className="eyebrow">
        <i /> سفارش شما
      </div>
      <h1>{checkout ? 'تسویه حساب' : 'سبد خرید'}</h1>
      <div className="commerce">
        <section className="stack">
          {checkout ? (
            <>
              <div className="box">
                <h2>
                  <MapPin /> آدرس تحویل
                </h2>
                {u?.addresses.map((a) => (
                  <label className="choice" key={a.id}>
                    <input
                      type="radio"
                      name="address"
                      checked={address === a.id}
                      onChange={() => A(a.id)}
                    />
                    <div>
                      <b>{a.receiver}</b>
                      <p>
                        {a.province}، {a.city}، {a.street}، پلاک {a.building}،
                        واحد {a.unit || '—'}
                      </p>
                    </div>
                  </label>
                ))}
                {!u?.addresses.length || edit ? (
                  <AddressForm
                    done={(id) => {
                      A(id)
                      E(false)
                    }}
                  />
                ) : (
                  <button className="textlink" onClick={() => E(true)}>
                    <Plus size={16} /> افزودن آدرس جدید
                  </button>
                )}
              </div>
              <div className="box">
                <h2>
                  <Truck /> روش ارسال
                </h2>
                {[false, true].map((f) => (
                  <label className="choice" key={String(f)}>
                    <input
                      type="radio"
                      name="delivery"
                      checked={fast === f}
                      onChange={() => F(f)}
                    />
                    {f
                      ? 'ارسال سریع · ۱ تا ۲ روز کاری'
                      : 'ارسال استاندارد · ۳ تا ۵ روز کاری'}
                    <b>
                      {shippingFee(paid, f)
                        ? money(shippingFee(paid, f))
                        : 'رایگان'}
                    </b>
                  </label>
                ))}
              </div>
              <div className="box">
                <h2>
                  <Wallet /> روش پرداخت
                </h2>
                <p>این خرید آزمایشی است و هیچ مبلغی پرداخت نمی‌شود.</p>
                <div className="two">
                  {methods.map((m) => (
                    <label
                      className={
                        'choice method ' + (method === m.id ? 'chosen' : '')
                      }
                      key={m.id}
                    >
                      <input
                        type="radio"
                        checked={method === m.id}
                        onChange={() => M(m.id)}
                        name="method"
                      />
                      <img
                        src={'/payment/' + m.img + '.svg'}
                        alt={'نشان ' + m.id}
                      />
                      <b>{m.id}</b>
                    </label>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="box">
                {lines.map((i) => (
                  <div className="cart-line" key={key(i)}>
                    <img src={i.image} alt={i.name} />
                    <div>
                      <h3>{i.name}</h3>
                      <p>
                        {i.color} · سایز {i.size}
                      </p>
                      <b>{money(i.paid)}</b>
                    </div>
                    <div className="cart-actions">
                      <div className="stepper">
                        <button
                          aria-label="افزایش تعداد"
                          disabled={i.qty >= db.inventory[key(i)]}
                          onClick={() =>
                            update((d) => {
                              const l = d.cart.find((v) => key(i) === key(v))!
                              l.qty = Math.min(l.qty + 1, d.inventory[key(l)])
                            })
                          }
                        >
                          <Plus />
                        </button>
                        {number(i.qty)}
                        <button
                          aria-label="کاهش تعداد"
                          disabled={i.qty <= 1}
                          onClick={() =>
                            update((d) => {
                              d.cart.find((v) => key(v) === key(i))!.qty--
                            })
                          }
                        >
                          <Minus />
                        </button>
                      </div>
                      <button
                        aria-label="حذف کالا"
                        onClick={() =>
                          update((d) => {
                            d.cart = d.cart.filter((v) => key(v) !== key(i))
                          })
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <Link className="textlink" to="/shop">
                ادامه خرید <ArrowLeft size={16} />
              </Link>
            </>
          )}
        </section>
        {total}
      </div>
      {review && selected && (
        <Modal title="بازبینی و تأیید سفارش" close={() => R(false)}>
          <div className="stack">
            <p>
              {selected.receiver} · {selected.city}، {selected.street}، پلاک{' '}
              {selected.building}
            </p>
            <p>
              {method} · {fast ? 'ارسال سریع' : 'ارسال استاندارد'}
            </p>
            {lines.map((l) => (
              <div className="row" key={key(l)}>
                <span>
                  {l.name} · {l.color} / {l.size} × {number(l.qty)}
                </span>
                <b>{money(l.paid * l.qty)}</b>
              </div>
            ))}
            <h3>مبلغ نهایی {money(paid + shipping)}</h3>
            <small>پرداخت و ارسال سفارش کاملاً شبیه‌سازی می‌شوند.</small>
            <button
              className="btn red"
              onClick={async () => {
                R(false)
                try {
                  const id = await purchase(selected, fast, method)
                  toast.success('سفارش با موفقیت ثبت شد')
                  nav('/confirmation/' + id, { replace: true })
                } catch {
                  toast.error('سبد خرید یا موجودی تغییر کرده است')
                }
              }}
            >
              <Check size={17} /> تأیید خرید آزمایشی
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}
