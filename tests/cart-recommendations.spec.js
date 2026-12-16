import { expect, test } from '@playwright/test'

const price = { amount: '10.00', currencyCode: 'EUR' }
const product = (id, title) => ({ id, handle: id, title, availableForSale: true, quickVariants: { nodes: [{ id: `v-${id}`, availableForSale: true, price }] }, priceRange: { minVariantPrice: price }, compareAtPriceRange: { minVariantPrice: price } })
const cart = { id: 'c1', checkoutUrl: 'https://example.com', totalQuantity: 1, cost: { subtotalAmount: price, totalAmount: price }, discountCodes: [], lines: { nodes: [{ id: 'l1', quantity: 1, cost: { totalAmount: price }, merchandise: { id: 'v1', title: 'Default Title', availableForSale: true, price, product: { id: 'in-cart', title: 'Shampoo', handle: 'shampoo' } } }] } }

for (const [name, complementary, heading, shown] of [
  ['hand-picked', [product('cloth', 'Doek'), product('in-cart', 'Shampoo')], 'Vaak samen gekocht', 'Doek'],
  ['fallback', [], 'Misschien ook iets voor jou', 'Wax'],
]) test(`cart recommendations: ${name}`, async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('streetmasters-shopify-cart', 'c1'))
  await page.route('**/api/2026-07/graphql.json', route => {
    const { variables } = route.request().postDataJSON()
    const data = variables.intent
      ? { productRecommendations: variables.intent === 'COMPLEMENTARY' ? complementary : [product('wax', 'Wax')] }
      : { cart }
    return route.fulfill({ json: { data } })
  })
  await page.goto('/winkelmand')
  const section = page.locator('section[aria-labelledby="cart-recommendations"]')
  await expect(section.getByRole('heading', { level: 2 }).first()).toHaveText(heading)
  await expect(section.locator('article')).toHaveCount(1)
  await expect(section).toContainText(shown)
  // Product names in the cart come back translated only if the cart query carries the language.
  const english = page.waitForRequest(request => { const body = request.postData() || ''; return body.includes('query Cart(') && body.includes('"language":"EN"') })
  await page.getByRole('button', { name: 'Open language menu' }).click()
  await page.locator('[data-analytics-item="en"]:visible').click()
  await english
})
