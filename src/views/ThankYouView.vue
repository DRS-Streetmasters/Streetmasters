<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import ShopLayout from '../components/shop/ShopLayout.vue'
import AppLinkButton from '../components/ui/AppLinkButton.vue'
import { setPageMeta } from '../lib/seo'
import { trackEvent } from '../lib/analytics'
import { useCartStore } from '../stores/cart'

const { t } = useI18n()
const cart = useCartStore()
let robots

onMounted(() => {
  setPageMeta(t('shop.thanks.title'), t('shop.thanks.text'))
  robots = document.createElement('meta')
  robots.name = 'robots'
  robots.content = 'noindex'
  document.head.append(robots)
  cart.refresh() // Shopify completes the paid cart, so this drops it from the header count
  trackEvent('Order: Thank You Viewed')
})
onUnmounted(() => robots?.remove())
</script>

<template>
  <ShopLayout>
    <div class="mx-auto max-w-xl py-10 text-center">
      <span class="material-symbols-outlined text-7xl text-primary" aria-hidden="true">check_circle</span>
      <h1 class="mt-6 font-headline text-4xl font-bold text-white md:text-5xl">{{ t('shop.thanks.title') }}</h1>
      <p class="mt-5 text-lg leading-relaxed text-on-surface-variant">{{ t('shop.thanks.text') }}</p>
      <div class="mt-10 flex flex-wrap justify-center gap-3">
        <AppLinkButton data-analytics-click="Thank You: Continue Shopping" to="/shop">{{ t('shop.thanks.shop') }}</AppLinkButton>
        <AppLinkButton data-analytics-click="Thank You: Home" variant="glass" to="/">{{ t('shop.thanks.home') }}</AppLinkButton>
      </div>
    </div>
  </ShopLayout>
</template>
