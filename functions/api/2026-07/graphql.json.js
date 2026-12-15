import { shopify } from '../../_config.js'

// Storefront API proxy. The version in the path must match shopify().version.
export async function onRequestPost({ request, env }) {
  const { domain, token, version } = shopify(env)
  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Shopify-Storefront-Access-Token': token }, body: await request.text() })
  return new Response(res.body, { status: res.status, headers: { 'Content-Type': 'application/json' } })
}
