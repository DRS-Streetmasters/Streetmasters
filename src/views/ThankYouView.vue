<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useI18n } from 'vue-i18n'
import MainHeader from '../components/layout/MainHeader.vue'
import MainFooter from '../components/layout/MainFooter.vue'
import AppLinkButton from '../components/ui/AppLinkButton.vue'
import { setPageMeta } from '../lib/seo'
import { trackEvent } from '../lib/analytics'
import { useCartStore } from '../stores/cart'

const { t } = useI18n()
const cart = useCartStore()
const publicBase = import.meta.env.BASE_URL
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
  <div class="bg-surface font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container">
    <MainHeader />

    <main class="relative flex min-h-[100dvh] items-center overflow-hidden">
      <div class="absolute inset-0" aria-hidden="true">
        <img class="h-full w-full object-cover brightness-50" :src="`${publicBase}image00001.webp`" alt="" />
        <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
      </div>

      <div class="relative z-10 mx-auto w-full max-w-4xl px-6 pt-32 pb-20 text-center md:pt-40 md:pb-24">
        <h1 class="font-headline text-[clamp(2.75rem,8vw,6rem)] leading-[1.05] text-balance font-black tracking-tighter text-purple-400 italic drop-shadow-[0_0_40px_rgba(192,132,252,0.3)]">
          {{ t('shop.thanks.heading') }}
          <span class="sr-only">— {{ t('shop.thanks.title') }}</span>
        </h1>
        <div class="mx-auto mt-4 flex items-center justify-center gap-3 text-purple-300" aria-hidden="true">
          <span class="h-px w-12 bg-gradient-to-r from-transparent to-purple-400/70"></span>
          <span class="material-symbols-outlined text-4xl">check_circle</span>
          <span class="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/70"></span>
        </div>
        <p class="mt-6 font-headline text-2xl font-bold text-white md:text-4xl">{{ t('shop.thanks.title') }}</p>
        <p class="mx-auto mt-4 max-w-lg text-base leading-relaxed text-stone-300 md:text-lg">{{ t('shop.thanks.text') }}</p>
        <div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <AppLinkButton data-analytics-click="Thank You: Continue Shopping" class="w-full sm:w-auto" size="md" to="/shop">{{ t('shop.thanks.shop') }}</AppLinkButton>
          <AppLinkButton data-analytics-click="Thank You: Home" class="w-full sm:w-auto" size="md" variant="glass" to="/">{{ t('shop.thanks.home') }}</AppLinkButton>
        </div>
      </div>
    </main>

    <MainFooter />
  </div>
</template>
