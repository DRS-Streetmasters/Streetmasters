<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppButton from '../ui/AppButton.vue'

const props = defineProps({ productId: { type: String, required: true } })
const { t } = useI18n()
const shop = import.meta.env.VITE_SHOPIFY_DOMAIN
const id = computed(() => props.productId.split('/').pop())
const data = ref(null)
const form = ref({ name: '', email: '', rating: 5, title: '', body: '' })
const hover = ref(0)
const status = ref('') // '', 'sending', 'sent', 'error'
const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n)

watch(id, async value => {
  data.value = null
  status.value = ''
  try {
    const res = await fetch(`https://api.judge.me/reviews/reviews_for_widget?${new URLSearchParams({ url: shop, shop_domain: shop, platform: 'shopify', product_id: value, per_page: 10, page: 1 })}`)
    if (res.ok && id.value === value) data.value = await res.json()
  } catch { /* reviews are optional: the section just stays empty */ }
}, { immediate: true })

async function submit() {
  status.value = 'sending'
  try {
    // Judge.me sends no CORS headers on POST, so /api/review (Pages Function or Vite proxy) forwards it.
    const res = await fetch('/api/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form.value, rating: Number(form.value.rating), shop_domain: shop, platform: 'shopify', id: id.value }) })
    if (!res.ok) throw new Error()
    status.value = 'sent'
    form.value = { name: '', email: '', rating: 5, title: '', body: '' }
  } catch { status.value = 'error' }
}
</script>

<template>
  <section class="mt-20 border-t border-white/10 pt-10" aria-labelledby="product-reviews">
    <h2 id="product-reviews" class="mb-2 font-headline text-2xl font-bold">{{ t('shop.reviews.title') }}</h2>
    <p v-if="data" class="mb-6 text-on-surface-variant"><span class="text-primary" aria-hidden="true">{{ stars(Math.round(Number(data.average_rating))) }}</span> {{ data.number_of_reviews ? t('shop.reviews.summary', { rating: Number(data.average_rating).toFixed(1), count: data.number_of_reviews }) : t('shop.reviews.none') }}</p>
    <ul v-if="data?.reviews?.length" class="mb-10 space-y-5">
      <li v-for="(r, i) in data.reviews" :key="r.id || i" class="rounded-2xl border border-white/10 bg-white/5 p-5">
        <p class="text-primary" aria-hidden="true">{{ stars(Number(r.rating)) }}</p>
        <p v-if="r.title" class="mt-1 font-bold">{{ r.title }}</p>
        <p class="mt-2 whitespace-pre-line">{{ r.body }}</p>
        <p class="mt-3 text-xs text-on-surface-variant">{{ r.reviewer?.name || r.reviewer_name || r.name }}</p>
      </li>
    </ul>
    <form class="max-w-xl space-y-4" @submit.prevent="submit">
      <h3 class="font-headline text-xl font-bold">{{ t('shop.reviews.write') }}</h3>
      <fieldset @mouseleave="hover = 0">
        <legend class="mb-2">{{ t('shop.reviews.rating') }}</legend>
        <div class="flex gap-1 text-3xl">
          <label v-for="n in 5" :key="n" class="cursor-pointer leading-none focus-within:outline focus-within:outline-2 focus-within:outline-primary" :class="n <= (hover || form.rating) ? 'text-primary' : 'text-outline'" @mouseenter="hover = n">
            <input v-model.number="form.rating" type="radio" name="rev-rating" :value="n" class="sr-only" :aria-label="t('shop.reviews.stars', { n })" />
            <span aria-hidden="true">{{ n <= (hover || form.rating) ? '★' : '☆' }}</span>
          </label>
        </div>
      </fieldset>
      <div><label for="rev-name" class="mb-2">{{ t('shop.reviews.name') }}</label><input id="rev-name" v-model="form.name" required maxlength="100" autocomplete="name" /></div>
      <div><label for="rev-email" class="mb-2">{{ t('shop.reviews.email') }}</label><input id="rev-email" v-model="form.email" type="email" required autocomplete="email" /></div>
      <div><label for="rev-title" class="mb-2">{{ t('shop.reviews.titleField') }}</label><input id="rev-title" v-model="form.title" maxlength="100" /></div>
      <div><label for="rev-body" class="mb-2">{{ t('shop.reviews.body') }}</label><textarea id="rev-body" v-model="form.body" required rows="5" maxlength="3000"></textarea></div>
      <AppButton type="submit" :disabled="status === 'sending'">{{ t('shop.reviews.submit') }}</AppButton>
      <p v-if="status === 'sent'" role="status">{{ t('shop.reviews.sent') }}</p>
      <p v-if="status === 'error'" role="alert" class="text-error">{{ t('shop.reviews.error') }}</p>
    </form>
  </section>
</template>
