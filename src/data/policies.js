import refund from './policies/retourbeleid.html?raw'
import terms from './policies/algemene-voorwaarden.html?raw'
import privacy from './policies/privacybeleid.html?raw'

// Text copied verbatim from the Shopify policies (checkout.streetmasters.be/policies/*). Edit the .html files to change it.
// Shipping policy and legal notice are empty in Shopify, so they have no page.
export const policies = [
  { path: '/retourbeleid', title: 'Terugbetalingsbeleid', html: refund },
  { path: '/algemene-voorwaarden', title: 'Algemene voorwaarden', html: terms },
  { path: '/privacybeleid', title: 'Privacybeleid', html: privacy },
]
