import { test, expect } from '@playwright/test'
import catalog from '../src/data/products.json' with { type: 'json' }
const p = catalog[0],
  variant = p.variants.find((v) => v.stock >= 3)!
test('guest cart, address entry, both payment options and order persistence', async ({
  page,
}) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/product/' + p.slug)
  await page.getByRole('button', { name: 'افزودن به سبد خرید' }).click()
  await expect(page.getByText('لطفاً رنگ و سایز را انتخاب کنید')).toBeVisible()
  await page.getByRole('button', { name: variant.color, exact: true }).click()
  await page.getByRole('button', { name: variant.size, exact: true }).click()
  await page.getByRole('button', { name: 'افزودن به سبد خرید' }).click()
  await page.getByRole('link', { name: 'سبد خرید', exact: true }).click()
  await page.getByRole('button', { name: 'افزایش تعداد' }).click()
  await page.getByRole('button', { name: 'کاهش تعداد' }).click()
  await page.getByRole('link', { name: 'ادامه و تسویه حساب' }).click()
  await expect(page).toHaveURL(/login\?next=/)
  await page.getByRole('button', { name: 'ورود با حساب نمایشی' }).click()
  await expect(page).toHaveURL(/checkout/)
  await page.getByRole('button', { name: 'افزودن آدرس جدید' }).click()
  for (const [label, value] of [
    ['نام گیرنده', 'سارا کریمی'],
    ['استان', 'فارس'],
    ['شهر', 'شیراز'],
    ['کد پستی', '۷۱۸۱۲۳۴۵۶۷'],
    ['نشانی کامل', 'خیابان زند'],
    ['پلاک', '۲۴'],
  ])
    await page.getByLabel(label, { exact: true }).fill(value)
  await page.getByRole('button', { name: 'ذخیره آدرس' }).click()
  for (const method of ['اسنپ‌پی', 'ترب‌پی'])
    await expect(page.getByAltText('نشان ' + method)).toBeVisible()
  await page.getByRole('radio', { name: /ترب‌پی/ }).check()
  await page.getByRole('radio', { name: /ارسال سریع/ }).check()
  await page.getByRole('button', { name: 'بازبینی سفارش' }).click()
  await page.getByRole('button', { name: 'تأیید خرید آزمایشی' }).click()
  await expect(
    page.getByRole('heading', { name: 'سفارش شما ثبت شد' }),
  ).toBeVisible()
  const state = () =>
    page.evaluate(() => JSON.parse(localStorage.getItem('rad.store.v1')!))
  const order = (await state()).orders[0]
  expect(order.method).toBe('ترب‌پی')
  expect(order.address.city).toBe('شیراز')
  expect(order.lines[0].pid).toBe(p.id)
  expect(
    (await state()).inventory[
      JSON.stringify([p.id, variant.color, variant.size])
    ],
  ).toBe(variant.stock - 1)
  expect((await state()).cart).toHaveLength(0)
  await page.reload()
  await expect(
    page.getByRole('heading', { name: 'سفارش شما ثبت شد' }),
  ).toBeVisible()
  await page.goto('/dashboard/payments')
  await expect(page.getByText(order.transaction)).toBeVisible()
  await page.goto('/dashboard/addresses')
  await page.getByRole('button', { name: 'انتخاب پیش‌فرض' }).click()
  await page.getByRole('button', { name: 'ویرایش' }).last().click()
  await page.getByLabel('شهر', { exact: true }).fill('مرودشت')
  await page.getByRole('button', { name: 'ذخیره آدرس' }).click()
  await page.getByRole('button', { name: 'حذف', exact: true }).last().click()
  await page.getByRole('button', { name: 'تأیید', exact: true }).click()
  await page.goto('/dashboard/profile')
  await page.getByLabel('نام', { exact: true }).fill('آراد')
  await page.getByRole('button', { name: 'ذخیره تغییرات' }).click()
  await page.reload()
  await expect(page.getByLabel('نام', { exact: true })).toHaveValue('آراد')
  await page.getByRole('button', { name: 'خروج از حساب' }).click()
  await page.getByRole('button', { name: 'تأیید', exact: true }).click()
  await page.goto('/dashboard/orders')
  await expect(page).toHaveURL(/login/)
  await page.getByLabel('شماره موبایل').fill('۰۹۱۲۱۱۱۲۲۳۳')
  await page.getByRole('button', { name: 'دریافت کد ورود' }).click()
  await expect(page.getByRole('button', { name: /ارسال مجدد/ })).toBeDisabled()
  await page.getByLabel('رقم ۱', { exact: true }).fill('۰۰۰۰۰۰')
  await page.getByRole('button', { name: 'تأیید و ورود' }).click()
  await expect(
    page.getByText('کد اشتباه است یا اعتبار آن پایان یافته است'),
  ).toBeVisible()
  const code = (await page.getByText(/کد ورود آزمایشی:/).innerText()).match(
    /\d{6}/,
  )![0]
  await page.getByLabel('رقم ۱', { exact: true }).fill(code)
  await page.getByRole('button', { name: 'تأیید و ورود' }).click()
  await expect(
    page.getByRole('heading', { name: 'سفارشی برای نمایش وجود ندارد' }),
  ).toBeVisible()
  await page.goto('/dashboard/payments')
  await expect(page.getByText('هنوز پرداختی ثبت نشده است')).toBeVisible()
  expect(errors).toEqual([])
})
test('mobile RTL, gallery, favorites and shareable filters', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390)
  await page.getByRole('button', { name: 'اسلاید بعدی' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'ریتم شهر',
  )
  await page.goto('/shop')
  await page.getByRole('button', { name: 'فیلترها', exact: true }).click()
  await page
    .getByRole('dialog')
    .getByRole('combobox', { name: 'دسته‌بندی', exact: true })
    .selectOption(p.category)
  await page.getByRole('button', { name: 'نمایش نتایج' }).click()
  await page.getByLabel('جستجوی محصول').fill(p.name)
  await page.reload()
  await expect(page.locator('.product-card')).toHaveCount(1)
  await page.getByRole('button', { name: 'افزودن به علاقه‌مندی‌ها' }).click()
  await page.goto('/favorites')
  await expect(page.locator('.product-card')).toHaveCount(1)
  await page.locator('.product-card h3').click()
  await page.getByRole('button', { name: 'بزرگ‌نمایی عکس' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'بستن' }).click()
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390)
})
