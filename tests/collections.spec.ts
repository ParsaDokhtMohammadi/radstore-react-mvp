import { expect, test } from '@playwright/test'

test('homepage collections scroll in RTL and reset when switching product tabs', async ({
  page,
}) => {
  await page.goto('/')
  const rail = page.getByRole('region', { name: 'انتخاب‌های راد' })
  const track = rail.locator('.collection-track')
  const previous = rail.getByRole('button', { name: /قبلی در/ })
  await expect(previous).toBeDisabled()
  await rail.getByRole('button', { name: /بعدی در/ }).click()
  await expect
    .poll(() => track.evaluate((el) => el.scrollLeft))
    .toBeLessThan(-10)
  await expect(previous).toBeEnabled()
  await page
    .getByRole('button', { name: 'پرفروش‌ترین‌ها', exact: true })
    .click()
  await expect(previous).toBeDisabled()
  await track.focus()
  await page.keyboard.press('ArrowLeft')
  await expect(previous).toBeEnabled()
  await previous.click()
  await expect(previous).toBeDisabled()
  await rail
    .getByRole('button', { name: 'افزودن به علاقه‌مندی‌ها' })
    .first()
    .click()
  await expect(
    page.locator('.Toastify__toast-container--top-center').getByRole('alert'),
  ).toBeVisible()
})

test('mobile collections stay within the page and honor reduced motion', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const categories = page.getByRole('region', { name: 'دسته‌بندی‌ها' })
  await categories.getByRole('button', { name: /بعدی در/ }).click()
  await expect(
    categories.getByRole('button', { name: /قبلی در/ }),
  ).toBeEnabled()
  await expect(categories.locator('.collection-track')).toHaveCSS(
    'scroll-behavior',
    'auto',
  )
  await expect(page.locator('.page-enter')).toHaveCSS('animation-name', 'none')
  await expect(page.locator('.scroll-reveal').last()).toHaveCSS('opacity', '1')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  )
})
