import i18n from '../i18n'

// The browser only talks to our own /api (Cloudflare Pages Functions, see functions/); Shopify is used directly for checkout only.
const ENDPOINT = '/api/2026-07/graphql.json'

export async function storefront(query, variables = {}, signal) {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal: signal || AbortSignal.timeout(20000),
  })
  const result = await response.json()
  if (!response.ok || result.errors?.length || !result.data) throw new Error('shop.errors.connection')
  return result.data
}

export function money(value, locale = 'nl') {
  if (!value) return ''
  return new Intl.NumberFormat(locale === 'nl' ? 'nl-BE' : 'en-BE', { style: 'currency', currency: value.currencyCode }).format(Number(value.amount))
}

export function safeShopifyUrl(value) {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : '#'
  } catch { return '#' }
}

export const productCardFields = `
  id handle title vendor description availableForSale category { name }
  quickVariants: variants(first: 2) { nodes { id availableForSale price { amount currencyCode } } }
  featuredImage { url altText width height }
  priceRange { minVariantPrice { amount currencyCode } }
  compareAtPriceRange { minVariantPrice { amount currencyCode } }
`

export async function getCatalog({ search = '', sort = 'featured', collection = '', after = null, language = 'NL', available = false }, signal) {
  const sorting = { featured: ['RELEVANCE', false], newest: ['CREATED_AT', true], priceAsc: ['PRICE', false], priceDesc: ['PRICE', true], title: ['TITLE', false], category: ['TITLE', false] }
  const [sortKey, reverse] = sorting[sort] || sorting.featured
  // Quote user input so Shopify search operators aren't interpreted as filters.
  const query = [search.trim() ? `title:${JSON.stringify(`*${search.trim()}*`)}` : '', available ? 'available_for_sale:true' : ''].filter(Boolean).join(' AND ')
  // Collections can't sort by category, so 'category' falls back to the collection's own order.
  if (collection) {
    const data = await storefront(`query Catalog($handle: String!, $after: String, $sort: ProductCollectionSortKeys!, $reverse: Boolean!, $filters: [ProductFilter!], $language: LanguageCode!) @inContext(language: $language, country: BE) {
      collection(handle: $handle) { products(first: 24, after: $after, sortKey: $sort, reverse: $reverse, filters: $filters) {
        nodes { ${productCardFields} } pageInfo { hasNextPage endCursor }
      } }
    }`, { handle: collection, after, sort: sort === 'featured' || sort === 'category' ? 'MANUAL' : sort === 'newest' ? 'CREATED' : sortKey, reverse, filters: available ? [{ available: true }] : [], language }, signal)
    return data.collection?.products || { nodes: [], pageInfo: { hasNextPage: false } }
  }
  const data = await storefront(`query Catalog($query: String, $after: String, $first: Int!, $sort: ProductSortKeys!, $reverse: Boolean!, $language: LanguageCode!) @inContext(language: $language, country: BE) {
    products(first: $first, after: $after, query: $query, sortKey: $sort, reverse: $reverse) {
      nodes { ${productCardFields} } pageInfo { hasNextPage endCursor }
    }
  }`, { query, after, first: sort === 'category' ? 250 : 24, sort: sortKey, reverse, language }, signal)
  return data.products
}

export async function getCollections(language = 'NL') {
  const data = await storefront(`query Collections($language: LanguageCode!) @inContext(language: $language) {
    collections(first: 100) { nodes {
      id handle title image { url altText }
      products(first: 1) { nodes { featuredImage { url altText } } }
    } }
  }`, { language })
  return data.collections.nodes
}

const homeCollectionsCache = new Map()
export function getHomeCollections(language = 'NL') {
  const cached = homeCollectionsCache.get(language)
  if (cached && Date.now() - cached.created < 60000) return cached.promise
  const promise = loadHomeCollections(language).catch(error => {
    homeCollectionsCache.delete(language)
    throw error
  })
  homeCollectionsCache.set(language, { promise, created: Date.now() })
  return promise
}

async function loadHomeCollections(language) {
  const data = await storefront(`query HomeCollections($language: LanguageCode!) @inContext(language: $language) {
    collections(first: 100) { nodes {
      id handle title image { url altText }
      products(first: 1) { nodes { featuredImage { url altText } } }
    } }
  }`, { language })
  return data.collections.nodes.filter(collection => collection.products.nodes.length).slice(0, 6)
}

export async function getProduct(handle, language = 'NL') {
  const data = await storefront(`query Product($handle: String!, $language: LanguageCode!) @inContext(language: $language, country: BE) {
    product(handle: $handle) {
      ${productCardFields} description descriptionHtml
      images(first: 30) { nodes { url altText width height } }
      variants(first: 250) { nodes { id title availableForSale selectedOptions { name value } price { amount currencyCode } compareAtPrice { amount currencyCode } image { url altText } } pageInfo { hasNextPage endCursor } }
    }
  }`, { handle, language })
  const product = data.product
  // Products can have more than 250 variants. Don't silently omit purchasable options.
  while (product?.variants.pageInfo.hasNextPage) {
    const next = await storefront(`query Variants($handle: String!, $after: String!, $language: LanguageCode!) @inContext(language: $language, country: BE) {
      product(handle: $handle) { variants(first: 250, after: $after) { nodes { id title availableForSale selectedOptions { name value } price { amount currencyCode } compareAtPrice { amount currencyCode } image { url altText } } pageInfo { hasNextPage endCursor } } }
    }`, { handle, after: product.variants.pageInfo.endCursor, language })
    product.variants.nodes.push(...next.product.variants.nodes)
    product.variants.pageInfo = next.product.variants.pageInfo
  }
  return product
}

export async function getRecommendations(productId, language = 'NL', intent = 'RELATED') {
  const data = await storefront(`query Recommendations($id: ID!, $language: LanguageCode!, $intent: ProductRecommendationIntent!) @inContext(language: $language, country: BE) {
    productRecommendations(productId: $id, intent: $intent) { ${productCardFields} }
  }`, { id: productId, language, intent })
  return data.productRecommendations || []
}

// Complementary = picked by hand in Search & Discovery; related = Shopify's own guess, used when nothing is picked.
export async function getCartRecommendations(productIds, language = 'NL') {
  for (const intent of ['COMPLEMENTARY', 'RELATED']) {
    // shortcut: only the first 5 cart products are asked, batch into one aliased query if that is too few
    const lists = await Promise.all(productIds.slice(0, 5).map(id => getRecommendations(id, language, intent).catch(() => [])))
    const items = [...new Map(lists.flat().filter(item => item.availableForSale && !productIds.includes(item.id)).map(item => [item.id, item])).values()]
    if (items.length) return { items: items.slice(0, 4), complementary: intent === 'COMPLEMENTARY' }
  }
  return { items: [], complementary: false }
}

export const cartFields = `
  id checkoutUrl totalQuantity
  cost { subtotalAmount { amount currencyCode } totalAmount { amount currencyCode } }
  discountCodes { code applicable }
  lines(first: 250) { nodes { id quantity cost { totalAmount { amount currencyCode } }
    merchandise { ... on ProductVariant { id title availableForSale image { url altText } product { id title handle } price { amount currencyCode } } }
  } }
`

const cartLanguage = () => i18n.global.locale.value.toUpperCase()

export async function getCart(id) {
  return (await storefront(`query Cart($id: ID!, $language: LanguageCode!) @inContext(language: $language) { cart(id: $id) { ${cartFields} } }`, { id, language: cartLanguage() })).cart
}

export async function cartMutation(name, declarations, argumentsText, variables) {
  const data = await storefront(`mutation CartMutation(${declarations}, $language: LanguageCode!) @inContext(language: $language) { ${name}(${argumentsText}) {
    cart { ${cartFields} } userErrors { field message code }
  } }`, { ...variables, language: cartLanguage() })
  const payload = data[name]
  if (payload.userErrors?.length) {
    const error = new Error('shop.errors.cart')
    error.details = payload.userErrors.map(item => item.message).join(' ')
    throw error
  }
  if (!payload.cart) throw new Error('shop.errors.expiredCart')
  return payload.cart
}
