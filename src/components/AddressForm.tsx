import { useState } from 'react'
import { toast } from 'react-toastify'
import { digits, phone, useShop, userOf } from '../services/store'
import type { Address } from '../services/store'
const labels = {
  receiver: 'نام گیرنده',
  phone: 'شماره موبایل گیرنده',
  province: 'استان',
  city: 'شهر',
  postal: 'کد پستی',
  street: 'نشانی کامل',
  building: 'پلاک',
  unit: 'واحد',
}
export default function AddressForm({
  address,
  done,
}: {
  address?: Address
  done: (id: string) => void
}) {
  const { db, update } = useShop(),
    u = userOf(db)!
  const [a, A] = useState<Address>(() =>
    address ?? {
      id: crypto.randomUUID(),
      receiver: (u.first + ' ' + u.last).trim(),
      phone: u.phone,
      city: '',
      province: '',
      postal: '',
      street: '',
      building: '',
      unit: '',
    },
  )
  return (
    <form
      className="form-grid"
      onSubmit={(e) => {
        e.preventDefault()
        if (
          !/^09\d{9}$/.test(phone(a.phone)) ||
          !/^\d{10}$/.test(digits(a.postal))
        )
          return void toast.error('شماره موبایل یا کد پستی معتبر نیست')
        if (Object.entries(a).some(([k, v]) => k !== 'unit' && !v.trim()))
          return void toast.error('اطلاعات آدرس را کامل کنید')
        update((d) => {
          const user = userOf(d)!
          const item = { ...a, phone: phone(a.phone), postal: digits(a.postal) }
          user.addresses = [
            ...user.addresses.filter((v) => v.id !== a.id),
            item,
          ]
          if (!user.defaultAddress) user.defaultAddress = item.id
        })
        toast.success('آدرس ذخیره شد')
        done(a.id)
      }}
    >
      {(Object.entries(labels) as [keyof typeof labels, string][]).map(
        ([k, t]) => (
          <label key={k} className={k === 'street' ? 'span2' : ''}>
            {t}
            {k === 'unit' ? ' (اختیاری)' : ''}
            <input
              required={k !== 'unit'}
              value={a[k]}
              inputMode={
                ['phone', 'postal', 'unit', 'building'].includes(k)
                  ? 'numeric'
                  : 'text'
              }
              onChange={(e) => A({ ...a, [k]: e.target.value })}
            />
          </label>
        ),
      )}
      <button className="btn red span2">ذخیره آدرس</button>
    </form>
  )
}
