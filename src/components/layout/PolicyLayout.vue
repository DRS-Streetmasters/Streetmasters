<script setup>
import { onMounted, watch } from 'vue'
import MainHeader from './MainHeader.vue'
import MainFooter from './MainFooter.vue'
import { setPageMeta } from '../../lib/seo'

const props = defineProps({ title: { type: String, required: true } })
const setMeta = () => setPageMeta(props.title, `${props.title} — Streetmasters`)
onMounted(setMeta)
watch(() => props.title, setMeta)
</script>

<template>
  <div class="bg-surface font-body text-on-surface">
    <MainHeader />
    <main class="mx-auto min-h-[80svh] max-w-3xl px-6 pt-32 pb-20 md:pt-44 md:pb-28">
      <h1 class="font-headline text-4xl leading-tight font-black tracking-tighter text-white md:text-5xl">{{ title }}</h1>
      <div class="policy-body mt-8 md:mt-10"><slot /></div>
    </main>
    <MainFooter />
  </div>
</template>

<style>
.policy-body { color: var(--color-on-surface-variant); font-size: 1rem; line-height: 1.8; overflow-wrap: anywhere; }
.policy-body p + p, .policy-body ul, .policy-body div > * + * { margin-top: 1.25rem; }
.policy-body h2 { margin-top: 2.5rem; color: white; font-family: var(--font-headline); font-size: 1.4rem; font-weight: 700; line-height: 1.3; }
.policy-body strong { color: white; }
.policy-body ul { list-style: disc; padding-left: 1.5rem; }
.policy-body li + li { margin-top: .5rem; }
.policy-body a { color: var(--color-primary); text-decoration: underline; text-underline-offset: 2px; }
</style>
