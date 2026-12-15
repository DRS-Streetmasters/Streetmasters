import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import vueDevTools from 'vite-plugin-vue-devtools'

// Public Google Tag Manager containers per environment (IDs are visible to visitors anyway).
const GTM_IDS = { main: 'GTM-N4CNBVMS', staging: 'GTM-PCFGCMD3' }

// Replaces <!--GTM--> in index.html with the container for this build, or nothing (dev, local).
function gtmPlugin(id) {
  const snippet = id ? `<!-- Google Tag Manager -->
    <script async src="https://www.googletagmanager.com/gtm.js?id=${id}"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
    </script>` : ''
  return { name: 'gtm', transformIndexHtml: html => html.replace('<!--GTM-->', snippet) }
}

// Dev only: runs functions/api/review.js so the form behaves like on Cloudflare.
function reviewFunctionPlugin(env) {
  return {
    name: 'review-function',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/api/review', async (req, res, next) => {
        if (req.method !== 'POST') return next()
        const chunks = []
        for await (const c of req) chunks.push(c)
        const { onRequestPost } = await import('./functions/api/review.js')
        const out = await onRequestPost({ request: new Request('http://localhost/api/review', { method: 'POST', body: Buffer.concat(chunks) }), env })
        res.statusCode = out.status
        res.end(Buffer.from(await out.arrayBuffer()))
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())
  // Cloudflare injects CF_PAGES_BRANCH; a local production build without it counts as production.
  const branch = process.env.CF_PAGES_BRANCH || (command === 'build' && mode === 'production' ? 'main' : '')
  const gtmId = env.VITE_GTM_ID ?? GTM_IDS[branch] ?? ''
  const previewBranch = ['staging', 'dev'].includes(process.env.CF_PAGES_BRANCH)
  const launchGate = env.VITE_LAUNCH_GATE ?? (previewBranch || mode !== 'production' ? 'false' : 'true')
  return {
    base: env.VITE_BASE_PATH || '/',
    // Dev stand-ins for functions/api (Vite does not run Pages Functions).
    server: { proxy: {
      '/api/2026-07/graphql.json': { target: `https://${env.SHOPIFY_DOMAIN || 'gamerzone-5174.myshopify.com'}`, changeOrigin: true, headers: { 'X-Shopify-Storefront-Access-Token': env.SHOPIFY_STOREFRONT_TOKEN || 'a4a75b5119e9be166b46cdbe623a7446' } },
      '/api/reviews': { target: 'https://api.judge.me', changeOrigin: true, rewrite: path => { const q = new URLSearchParams(path.split('?')[1]); const d = env.SHOPIFY_DOMAIN || 'gamerzone-5174.myshopify.com'; return `/reviews/reviews_for_widget?${new URLSearchParams({ url: d, shop_domain: d, platform: 'shopify', product_id: q.get('product_id'), per_page: q.get('per_page'), page: q.get('page') })}` } },
    } },
    define: { 'import.meta.env.VITE_LAUNCH_GATE': JSON.stringify(launchGate) },
    plugins: [reviewFunctionPlugin(env), gtmPlugin(gtmId), vue(),tailwindcss(), ...(command === 'serve' ? [vueDevTools()] : [])],
  }
})
