// Same URLs as the Shopify policies (checkout.streetmasters.be/policies/*). The text lives in src/views/policies/*.vue (NL + EN).
// Shipping policy and legal notice are empty in Shopify, so they have no page.
export const policies = [
  { key: 'RefundPolicy', path: '/policies/refund-policy', title: { nl: 'Terugbetalingsbeleid', en: 'Refund policy' }, component: () => import('../views/policies/RefundPolicy.vue') },
  { key: 'TermsPolicy', path: '/policies/terms-of-service', title: { nl: 'Algemene voorwaarden', en: 'Terms and conditions' }, component: () => import('../views/policies/TermsPolicy.vue') },
  { key: 'PrivacyPolicy', path: '/policies/privacy-policy', title: { nl: 'Privacybeleid', en: 'Privacy policy' }, component: () => import('../views/policies/PrivacyPolicy.vue') },
]

export const policyTitle = (key, locale) => policies.find(p => p.key === key).title[locale] || policies.find(p => p.key === key).title.nl
