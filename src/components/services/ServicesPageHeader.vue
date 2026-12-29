<script setup>
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import PageHero from '../layout/PageHero.vue'
import AppLinkButton from '../ui/AppLinkButton.vue'

const { t } = useI18n()
const { name } = useRoute()
const copy = name === 'diensten' ? 'servicesPage.header' : `servicesPage.${name}`
</script>

<template>
  <PageHero class="mb-12 md:mb-16" :label="t('servicesPage.header.label')" :title="t(`${copy}.title`)" :description="t(`${copy}.subtitle`)" :target="name === 'wrapping' ? '#wrapping' : '#exterior'">
    <AppLinkButton v-if="name !== 'wrapping'" data-analytics-click="Services Page Header: Exterior" class="w-full text-base hover:scale-105 sm:w-auto md:text-lg" href="#exterior" size="lg">{{ t('servicesPage.header.exterior') }}</AppLinkButton>
    <AppLinkButton v-if="name !== 'wrapping'" data-analytics-click="Services Page Header: Interior" class="w-full text-base sm:w-auto md:text-lg" href="#interior" size="lg" variant="glass">{{ t('servicesPage.header.interior') }}</AppLinkButton>
    <AppLinkButton v-if="name !== 'detailing'" data-analytics-click="Services Page Header: Wrapping" class="w-full text-base sm:w-auto md:text-lg" href="#wrapping" size="lg" variant="glass">{{ t('servicesPage.header.wrapping') }}</AppLinkButton>
  </PageHero>
</template>
