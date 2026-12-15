export const reviewsShop = import.meta.env.VITE_SHOPIFY_DOMAIN
export const PER_PAGE = 6
export const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n)

// Judge.me public review API (CORS-open, no token). Returns null on failure: reviews are optional.
const firstPages = new Map() // shop cards and the product page share one request per product
export function getReviews(productGid, page = 1) {
  if (page > 1) return fetchReviews(productGid, page)
  if (!firstPages.has(productGid)) firstPages.set(productGid, fetchReviews(productGid, 1))
  return firstPages.get(productGid)
}

async function fetchReviews(productGid, page = 1) {
  const id = productGid.split('/').pop()
  if (import.meta.env.DEV && location.search.includes('mockReviews')) { // dev-only test data, never in production builds
    const all = ['Jens V.', 'Sofie D.', 'Kevin M.', 'Lotte P.', 'Tom B.', 'Eva L.', 'Bram H.', 'Nina S.'].map((name, i) => ({ id: i, rating: [5, 5, 4, 3, 5, 4, 5, 2][i], title: ['Geweldig', 'Aanrader', 'Stoer', 'Oké', 'Top cadeau', 'Mooi', 'Fijn', 'Matig'][i], body: 'Testreview om de weergave te controleren.', reviewer_name: name }))
    return { number_of_reviews: all.length, average_rating: '4.1', reviews: all.slice((page - 1) * PER_PAGE, page * PER_PAGE), pagination: { total_pages: Math.ceil(all.length / PER_PAGE), current_page: page } }
  }
  try {
    const res = await fetch(`https://api.judge.me/reviews/reviews_for_widget?${new URLSearchParams({ url: reviewsShop, shop_domain: reviewsShop, platform: 'shopify', product_id: id, per_page: PER_PAGE, page })}`)
    return res.ok ? await res.json() : null
  } catch { return null }
}
