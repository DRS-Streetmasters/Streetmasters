import { shopify } from '../_config.js'

// Forwards the review form to Judge.me (their POST endpoint has no CORS headers). No token needed.
export async function onRequestPost({ request, env }) {
  const b = await request.json().catch(() => null)
  if (!b || !(b.rating >= 1 && b.rating <= 5) || !b.name || !b.email || !b.body || !/^\d+$/.test(b.id)) return new Response('Bad request', { status: 400 })
  const body = { id: b.id, name: b.name, email: b.email, rating: b.rating, title: b.title, body: b.body, shop_domain: shopify(env).domain, platform: 'shopify' }
  const res = await fetch('https://judge.me/api/v1/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  return new Response(null, { status: res.ok ? 204 : 502 })
}
