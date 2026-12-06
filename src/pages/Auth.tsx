import { useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ArrowLeft, Smartphone } from 'lucide-react'
import { digits, phone, number, useShop, userOf } from '../services/store'
export default function Auth() {
  const [params] = useSearchParams(),
    url = params.get('next') || '/dashboard',
    next =
      url.startsWith('/') && !url.startsWith('//') && !url.includes('\\')
        ? url
        : '/dashboard'
  const { db, update } = useShop(),
    nav = useNavigate(),
    [mobile, F] = useState(''),
    [challenge, H] = useState<{ code: string; start: number } | null>(null),
    [now, T] = useState(Date.now),
    [values, V] = useState<string[]>(Array(6).fill('')),
    inputs = useRef<(HTMLInputElement | null)[]>([])
  useEffect(() => {
    if (!challenge) return
    inputs.current[0]?.focus()
    const timer = setInterval(() => T(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [challenge])
  if (userOf(db)) return <Navigate replace to={next} />
  function issue() {
    const normalized = phone(mobile)
    if (!/^09\d{9}$/.test(normalized))
      return void toast.error('شماره موبایل معتبر وارد کنید')
    F(normalized)
    const code = String(
        100000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900000),
      ),
      start = Date.now()
    H({ code, start })
    T(start)
    V(Array(6).fill(''))
    toast.info('کد ورود آزمایشی: ' + code, { autoClose: 20000 })
  }
  function login(demo: boolean) {
    if (
      !demo &&
      (!challenge ||
        Date.now() - challenge.start >= 120000 ||
        values.join('') !== challenge.code)
    )
      return void toast.error('کد اشتباه است یا اعتبار آن پایان یافته است')
    update((d) => {
      let u = demo
        ? d.users.find((u) => u.id === 'demo')
        : d.users.find((u) => u.phone === mobile)
      if (!u) {
        u = {
          id: crypto.randomUUID(),
          first: '',
          last: '',
          email: '',
          phone: mobile,
          addresses: [],
          defaultAddress: '',
        }
        d.users.push(u)
      }
      d.session = u.id
      d.favorites[u.id] = [
        ...new Set([
          ...(d.favorites[u.id] ?? []),
          ...(d.favorites.guest ?? []),
        ]),
      ]
      d.favorites.guest = []
    })
    toast.success('با موفقیت وارد شدید')
    nav(next, { replace: true })
  }
  const elapsed = challenge ? Math.floor((now - challenge.start) / 1000) : 0
  function fill(i: number, value: string) {
    const chars = digits(value)
      .replace(/\D/g, '')
      .slice(0, 6 - i)
      .split('')
    const a = [...values]
    a[i] = ''
    chars.forEach((v, j) => (a[i + j] = v))
    V(a)
    inputs.current[Math.min(5, i + chars.length)]?.focus()
  }
  return (
    <div className="wrap page">
      <section className="auth box">
        <Smartphone className="red-icon" />
        <h1>{challenge ? 'تأیید کد ورود' : 'ورود به راد استور'}</h1>
        <p>
          {challenge
            ? 'کد شش‌رقمی نمایش‌داده‌شده را وارد کنید.'
            : 'برای ورود یا ساخت حساب، شماره موبایل خود را وارد کنید.'}
        </p>
        <form
          className="stack"
          onSubmit={(e) => {
            e.preventDefault()
            if (challenge) login(false)
            else issue()
          }}
        >
          {!challenge ? (
            <label>
              شماره موبایل
              <input
                type="tel"
                dir="ltr"
                placeholder="۰۹۱۲۱۲۳۴۵۶۷"
                required
                value={mobile}
                onChange={(e) => F(e.target.value)}
              />
            </label>
          ) : (
            <>
              <div className="otp" dir="ltr">
                {values.map((v, i) => (
                  <input
                    key={i}
                    inputMode="numeric"
                    autoComplete={i === 0 ? 'one-time-code' : 'off'}
                    aria-label={'رقم ' + number(i + 1)}
                    ref={(el) => {
                      inputs.current[i] = el
                    }}
                    value={v}
                    onFocus={(e) => e.target.select()}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !v)
                        inputs.current[i - 1]?.focus()
                    }}
                    onChange={(e) => fill(i, e.target.value)}
                    onPaste={(e) => {
                      e.preventDefault()
                      fill(i, e.clipboardData.getData('text'))
                    }}
                  />
                ))}
              </div>
              <small>
                اعتبار کد: {number(Math.max(0, 120 - elapsed))} ثانیه
              </small>
              <div className="row">
                <button type="button" disabled={elapsed < 30} onClick={issue}>
                  ارسال مجدد {elapsed < 30 && number(30 - elapsed)}
                </button>
                <button type="button" onClick={() => H(null)}>
                  ویرایش شماره
                </button>
              </div>
            </>
          )}
          <button className="btn red">
            {challenge ? 'تأیید و ورود' : 'دریافت کد ورود'}{' '}
            <ArrowLeft size={17} />
          </button>
        </form>
        <hr />
        <button className="btn wide" onClick={() => login(true)}>
          ورود با حساب نمایشی
        </button>
        <small>
          ورود شبیه‌سازی شده است. کد داخل سایت نمایش داده می‌شود و پیامکی ارسال
          نمی‌شود.
        </small>
      </section>
    </div>
  )
}
