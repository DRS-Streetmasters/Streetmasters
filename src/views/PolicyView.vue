<script setup>
import { computed, onMounted } from 'vue'
import DOMPurify from 'dompurify'
import MainHeader from '../components/layout/MainHeader.vue'
import MainFooter from '../components/layout/MainFooter.vue'
import { setPageMeta } from '../lib/seo'

const props = defineProps({ title: { type: String, required: true }, html: { type: String, required: true } })
// Links keep working but never carry the opener reference.
const content = computed(() => DOMPurify.sanitize(props.html, { USE_PROFILES: { html: true }, ADD_ATTR: ['target'] }))
onMounted(() => setPageMeta(props.title, `${props.title} van Streetmasters.`))
</script>

<template>
  <div class="bg-surface font-body text-on-surface">
    <MainHeader />
    <main class="mx-auto min-h-[80svh] max-w-3xl px-6 pt-32 pb-20 md:pt-44 md:pb-28">
      <h1 class="font-headline text-4xl leading-tight font-black tracking-tighter text-white md:text-5xl">{{ title }}</h1>
      <div class="policy-body mt-8 md:mt-10" v-html="content"></div>
    </main>
    <MainFooter />
  </div>
</template>

<style>
.policy-body { color: var(--color-on-surface-variant); font-size: 1rem; line-height: 1.8; overflow-wrap: anywhere; }
.policy-body > * + *, .policy-body div > * + * { margin-top: 1.25rem; }
.policy-body h2 { margin-top: 2.5rem; color: white; font-family: var(--font-headline); font-size: 1.4rem; font-weight: 700; line-height: 1.3; }
.policy-body strong { color: white; }
.policy-body ul { list-style: disc; padding-left: 1.5rem; }
.policy-body li + li { margin-top: .5rem; }
.policy-body a { color: var(--color-primary); text-decoration: underline; text-underline-offset: 2px; }
</style>
