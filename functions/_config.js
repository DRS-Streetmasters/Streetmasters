// Server-side only: the browser never talks to Shopify or Judge.me directly. Override per environment with SHOPIFY_DOMAIN / SHOPIFY_STOREFRONT_TOKEN.
export const shopify = env => ({
  domain: env.SHOPIFY_DOMAIN || 'gamerzone-5174.myshopify.com',
  token: env.SHOPIFY_STOREFRONT_TOKEN || 'a4a75b5119e9be166b46cdbe623a7446',
  version: '2026-07',
})
