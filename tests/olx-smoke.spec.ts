import { expect, test } from '@playwright/test'

const closeCookiesIfVisible = async (page: import('@playwright/test').Page) => {
  const button = page
    .locator('button')
    .filter({ hasText: /прийняти|accept/i })
    .first()
  if (await button.isVisible({ timeout: 3000 }).catch(() => false)) {
    await button.click()
  }
}

test.describe('OLX smoke', () => {
  test('search returns listing cards', async ({ page }) => {
    await page.goto('https://www.olx.ua/uk/')
    await closeCookiesIfVisible(page)

    const searchInput = page.locator('input[type="search"], input[name="search[filter_float_q]"]').first()
    await searchInput.fill('iphone')
    await searchInput.press('Enter')

    await expect(page).toHaveURL(/olx\.ua\/uk\/list/i)
    await expect(page.locator('[data-cy="l-card"]').first()).toBeVisible()
  })

  test('home page has active search input', async ({ page }) => {
    await page.goto('https://www.olx.ua/uk/')
    await closeCookiesIfVisible(page)

    const searchInput = page.locator('input[type="search"], input[name="search[filter_float_q]"]').first()
    await expect(searchInput).toBeVisible()
    await searchInput.fill('ноутбук')
    await expect(searchInput).toHaveValue(/ноутбук/i)
  })
})
