<script setup>
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { policies } from '../../data/policies'

const { t, locale } = useI18n()
const logoUrl = `${import.meta.env.BASE_URL}logo.webp`
</script>

<template>
  <footer class="w-full border-t border-white/5 bg-stone-950 px-6 py-12 md:px-8">
    <div class="mx-auto flex max-w-screen-2xl flex-col items-center justify-between gap-10 md:flex-row md:gap-6">
      <div class="flex flex-col items-center gap-2 md:items-start">
        <RouterLink data-analytics-click="Footer: Logo Home" to="/" class="relative block h-12 w-48 overflow-hidden md:h-14 md:w-60">
          <img :src="logoUrl" :alt="t('images.logoHome')" width="1920" height="1080" loading="lazy" class="absolute top-1/2 left-0 h-auto w-full -translate-y-1/2" />
        </RouterLink>
        <p class="text-center font-body text-xs leading-relaxed text-stone-400 md:text-left md:text-sm">{{ t('common.footer.tagline') }}</p>
        <p class="text-center font-body text-[10px] leading-relaxed tracking-wide text-stone-400 md:text-left md:text-xs">{{ t('common.footer.vat') }}</p>
        <p class="text-center font-body text-[10px] leading-relaxed tracking-wide text-stone-400 md:text-left md:text-xs">
          Designed and developed by
          <a data-analytics-click="Footer: Developer Website" class="text-primary underline underline-offset-2 transition-colors hover:text-white" href="https://driesbielen.be" target="_blank" rel="noopener noreferrer">
            Dries Bielen
          </a>
        </p>
      </div>

      <div class="flex flex-col items-center gap-4 md:items-end">
        <nav :aria-label="t('common.nav.services')" class="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-end">
          <RouterLink v-for="name in ['detailing', 'wrapping']" :key="name" data-analytics-click="Footer: Service" :data-analytics-item="name" :to="`/${name}`" class="font-body text-xs text-stone-400 underline-offset-4 transition-colors hover:text-white hover:underline md:text-sm">{{ t(`servicesPage.${name}.title`) }}</RouterLink>
        </nav>
        <nav :aria-label="t('common.footer.legal')" class="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-end">
          <RouterLink v-for="p in policies" :key="p.path" data-analytics-click="Footer: Policy" :data-analytics-item="p.path" :to="p.path" class="font-body text-xs text-stone-400 underline-offset-4 transition-colors hover:text-white hover:underline md:text-sm">{{ p.title[locale] || p.title.nl }}</RouterLink>
        </nav>
        <div class="text-center font-body text-[10px] text-stone-400 md:text-sm">{{ t('common.footer.copyright', { year: new Date().getFullYear() }) }}</div>
      </div>
    </div>
  </footer>
</template>
