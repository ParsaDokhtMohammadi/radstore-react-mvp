import { test, expect } from '@playwright/test'
test('recovers malformed storage and enforces a sold-out variant', async ({
  page,
}) => {
  await page.goto('/')
  await page.evaluate(() => localStorage.setItem('rad.store.v1', '{broken'))
  await page.reload()
  await page.goto('/product/graphite-hoodie')
  const stockKey = await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem('rad.store.v1')!)
    const k = Object.keys(db.inventory).find(
      (k) => JSON.parse(k)[0] === 'rad-001',
    )!
    db.inventory[k] = 0
    localStorage.setItem('rad.store.v1', JSON.stringify(db))
    return k
  })
  const [, color, size] = JSON.parse(stockKey)
  await page.reload()
  await page.getByRole('button', { name: color, exact: true }).click()
  await expect(
    page.getByRole('button', { name: size, exact: true }),
  ).toBeDisabled()
  await page.goto('/checkout')
  await expect(page).toHaveURL(/login/)
})
test('OTP expiry, resend and Persian digits', async ({ page }) => {
  await page.goto('/login')
  await page.clock.install()
  await page.getByLabel('شماره موبایل').fill('+۹۸۹۱۲۱۲۳۴۵۶۷')
  await page.getByRole('button', { name: 'دریافت کد ورود' }).click()
  const old = (await page.getByText(/کد ورود آزمایشی:/).innerText()).match(
    /\d{6}/,
  )![0]
  await page.clock.fastForward(121000)
  await page.getByLabel('رقم ۱', { exact: true }).fill(old)
  await page.getByRole('button', { name: 'تأیید و ورود' }).click()
  await expect(
    page.getByText('کد اشتباه است یا اعتبار آن پایان یافته است'),
  ).toBeVisible()
  await page.getByRole('button', { name: /ارسال مجدد/ }).click()
  const code = (
    await page
      .getByText(/کد ورود آزمایشی:/)
      .last()
      .innerText()
  ).match(/\d{6}/)![0]
  await page
    .getByLabel('رقم ۱', { exact: true })
    .fill(code.replace(/\d/g, (c) => '۰۱۲۳۴۵۶۷۸۹'[Number(c)]))
  await page.getByRole('button', { name: 'تأیید و ورود' }).click()
  await expect(page).toHaveURL(/dashboard/)
})
