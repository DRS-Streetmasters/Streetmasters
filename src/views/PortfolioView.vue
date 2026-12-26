<script setup>
import { useI18n } from 'vue-i18n'
import PageHero from '../components/layout/PageHero.vue'
import MainHeader from '../components/layout/MainHeader.vue'
import MainFooter from '../components/layout/MainFooter.vue'
import AppLinkButton from '../components/ui/AppLinkButton.vue'

const { t } = useI18n()

const publicBase = import.meta.env.BASE_URL

const projects = [
  { image: 'portfolio-aprilia-rsv4.webp', title: 'Aprilia RSV4' },
  { image: 'portfolio-mercedes-g63.webp', title: 'Mercedes-AMG G 63' },
  { image: 'portfolio-bentley-bentayga.webp', title: 'Bentley Bentayga' },
  { image: 'WhatsApp Image 2026-10-02 at 23.40.53.webp', title: 'Mercedes-AMG' },
  { image: 'image00013.webp', title: 'Mercedes-Benz' },
]
</script>

<template>
  <div class="overflow-x-hidden bg-surface font-body text-on-surface selection:bg-primary-container selection:text-on-primary-container">
    <MainHeader />

    <main>
      <PageHero :label="t('portfolioPage.label')" :title="t('portfolioPage.title')" :description="t('portfolioPage.subtitle')" target="#portfolio-projects" />
      <div class="px-6 pt-10 pb-20 md:px-8 md:pt-14 md:pb-32">
      <section id="portfolio-projects" class="mx-auto max-w-screen-2xl scroll-mt-28">
        <div class="mb-10 flex items-center gap-4 md:mb-12 md:gap-6">
          <h2 class="font-headline text-2xl font-bold tracking-tight whitespace-nowrap md:text-4xl">{{ t('portfolioPage.featured') }}</h2>
          <div class="h-px flex-1 bg-white/10"></div>
        </div>

        <div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
          <article
            v-for="project in projects"
            :key="project.image"
            class="group relative overflow-hidden rounded-3xl border border-white/10 bg-surface-container-low"
          >
            <img :src="`${publicBase}${project.image}`" :alt="project.title" loading="lazy" class="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div class="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 md:p-8">
              <p class="font-headline text-xl font-bold uppercase md:text-2xl">{{ project.title }}</p>
            </div>
          </article>
        </div>
      </section>

      <section class="mx-auto mt-16 max-w-screen-2xl md:mt-24">
        <div class="relative overflow-hidden rounded-3xl border border-primary/20 bg-surface-container-low p-8 md:p-12">
          <div class="absolute top-0 right-0 -mr-24 -mt-24 h-56 w-56 rounded-full bg-primary/10 blur-[90px]"></div>
          <div class="relative z-10 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
            <div class="max-w-2xl">
              <h3 class="mb-3 font-headline text-3xl font-bold tracking-tight text-white uppercase md:text-5xl">
                {{ t('portfolioPage.ctaTitle') }}
              </h3>
              <p class="text-base leading-relaxed text-on-surface-variant md:text-lg">
                {{ t('portfolioPage.ctaText') }}
              </p>
            </div>
            <AppLinkButton data-analytics-click="Portfolio: Contact Us" class="w-full md:w-auto" size="md" to="/offerte">{{ t('common.cta.contactUs') }}</AppLinkButton>
          </div>
        </div>
      </section>
      </div>
    </main>

    <MainFooter />
  </div>
</template>
