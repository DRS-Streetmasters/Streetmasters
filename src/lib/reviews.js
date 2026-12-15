export const PER_PAGE = 6
export const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n)

// Judge.me reviews via our own /api/reviews proxy. Returns null on failure: reviews are optional.
const firstPages = new Map() // shop cards and the product page share one request per product
export function getReviews(productGid, page = 1) {
  if (page > 1) return fetchReviews(productGid, page)
  if (!firstPages.has(productGid)) firstPages.set(productGid, fetchReviews(productGid, 1))
  return firstPages.get(productGid)
}

async function fetchReviews(productGid, page = 1) {
  const id = productGid.split('/').pop()
  try {
    const res = await fetch(`/api/reviews?${new URLSearchParams({ product_id: id, per_page: PER_PAGE, page })}`)
    return res.ok ? await res.json() : null
  } catch { return null }
}
