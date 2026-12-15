import { shopify } from '../_config.js'

export async function onRequestGet({ request, env }) {
  const { domain } = shopify(env)
  const q = new URL(request.url).searchParams
  const params = new URLSearchParams({ url: domain, shop_domain: domain, platform: 'shopify', product_id: /^\d+$/.test(q.get('product_id')) ? q.get('product_id') : '0', per_page: Math.min(Number(q.get('per_page')) || 6, 20), page: Math.max(Number(q.get('page')) || 1, 1) })
  const res = await fetch(`https://api.judge.me/reviews/reviews_for_widget?${params}`)
  return new Response(res.body, { status: res.status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' } })
}
