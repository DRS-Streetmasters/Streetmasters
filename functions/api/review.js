// Forwards the review form to Judge.me (their POST endpoint has no CORS headers). Public data only: no token needed.
export async function onRequestPost({ request }) {
  const b = await request.json().catch(() => null)
  if (!b || !b.shop_domain?.endsWith('.myshopify.com') || !(b.rating >= 1 && b.rating <= 5) || !b.name || !b.email || !b.body) return new Response('Bad request', { status: 400 })
  const res = await fetch('https://judge.me/api/v1/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) })
  return new Response(null, { status: res.ok ? 204 : 502 })
}
