import { expect, test } from '@playwright/test'

test('page, dialog and disclosure fades preserve native keyboard behavior', async ({
  page,
}) => {
  await page.goto('/product/graphite-hoodie')
  await expect(page.locator('.page-enter')).toHaveCSS(
    'animation-name',
    'enter-page',
  )
  const trigger = page.getByRole('button', { name: 'بزرگ‌نمایی عکس' })
  await trigger.click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toHaveCSS('transition-property', /opacity/)
  await expect(dialog).toHaveCSS('opacity', '1')
  await dialog.evaluate((el) => {
    el.addEventListener('transitionrun', (event) => {
      if (
        (event as TransitionEvent).propertyName === 'opacity' &&
        !el.hasAttribute('open')
      )
        document.body.dataset.sawDialogExit = 'true'
    })
  })
  await page.keyboard.press('Escape')
  await expect(dialog).toHaveCount(0)
  await expect(page.locator('body')).toHaveAttribute(
    'data-saw-dialog-exit',
    'true',
  )
  await expect(trigger).toBeFocused()
  const shipping = page
    .locator('details')
    .filter({ has: page.getByText('اطلاعات ارسال', { exact: true }) })
  const summary = shipping.locator('summary')
  await summary.focus()
  await page.keyboard.press('Enter')
  await expect(shipping).toHaveAttribute('open', '')
  const opacity = () =>
    shipping.evaluate((el) => getComputedStyle(el, '::details-content').opacity)
  await expect.poll(opacity).toBe('1')
  await page.keyboard.press('Space')
  await expect.poll(opacity).toBe('0')
  await expect(summary).toBeFocused()
  await trigger.click()
  await page.mouse.click(5, 5)
  await expect(dialog).toHaveCount(0)
})
