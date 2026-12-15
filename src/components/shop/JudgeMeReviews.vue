<script setup>
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { getReviews, reviewText, stars } from '../../lib/reviews'
import AppButton from '../ui/AppButton.vue'

const props = defineProps({ productId: { type: String, required: true }, data: { type: Object, default: null } })
const { t } = useI18n()
const id = computed(() => props.productId.split('/').pop())
const summary = ref(null)
const reviews = ref([])
const page = ref(1)
const loadingMore = ref(false)
const hasMore = computed(() => page.value < (summary.value?.pagination?.total_pages || 0))
const form = ref({ name: '', email: '', rating: 5, title: '', body: '' })
const open = ref(false)
const hover = ref(0)
const status = ref('') // '', 'sending', 'sent', 'error'

watch(() => props.data, value => { summary.value = value; reviews.value = value?.reviews || []; page.value = 1 }, { immediate: true })

async function more() {
  loadingMore.value = true
  const next = await getReviews(props.productId, page.value + 1)
  if (next) { reviews.value = [...reviews.value, ...next.reviews]; page.value++ }
  loadingMore.value = false
}

async function submit() {
  status.value = 'sending'
  try {
    // Judge.me sends no CORS headers on POST, so /api/review (Pages Function or Vite proxy) forwards it.
    const res = await fetch('/api/review', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form.value, rating: Number(form.value.rating), id: id.value }) })
    if (!res.ok) throw new Error()
    status.value = 'sent'
    form.value = { name: '', email: '', rating: 5, title: '', body: '' }
  } catch { status.value = 'error' }
}
</script>

<template>
  <section class="mt-20 border-t border-white/10 pt-12" aria-labelledby="product-reviews">
    <div class="flex flex-wrap items-end justify-between gap-6">
      <div>
        <h2 id="product-reviews" class="font-headline text-2xl font-bold">{{ t('shop.reviews.title') }}</h2>
        <div v-if="summary" class="mt-3 flex items-center gap-3">
          <span v-if="summary.number_of_reviews" class="font-headline text-4xl font-bold text-white">{{ Number(summary.average_rating).toFixed(1) }}</span>
          <span class="text-2xl tracking-wider text-primary" aria-hidden="true">{{ stars(Math.round(Number(summary.average_rating))) }}</span>
          <span class="text-sm text-on-surface-variant">{{ summary.number_of_reviews ? t('shop.reviews.count', { count: summary.number_of_reviews }) : t('shop.reviews.none') }}</span>
        </div>
      </div>
      <AppButton v-if="!open" type="button" @click="open = true">{{ t('shop.reviews.write') }}</AppButton>
    </div>

    <div v-if="open" class="mt-8 grid gap-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6 md:p-10 lg:grid-cols-[2fr_3fr] lg:gap-14">
      <div>
        <h3 class="font-headline text-2xl font-bold text-white">{{ t('shop.reviews.write') }}</h3>
        <p class="mt-3 text-sm leading-relaxed text-on-surface-variant">{{ t('shop.reviews.intro') }}</p>
        <fieldset class="mt-8" @mouseleave="hover = 0">
          <legend class="mb-3 text-xs font-bold tracking-widest text-outline uppercase">{{ t('shop.reviews.rating') }}</legend>
          <div class="flex gap-1.5">
            <label v-for="n in 5" :key="n" class="cursor-pointer leading-none transition-transform hover:scale-110 focus-within:outline focus-within:outline-2 focus-within:outline-primary" :class="n <= (hover || form.rating) ? 'text-primary' : 'text-outline/60'" @mouseenter="hover = n">
              <input v-model.number="form.rating" type="radio" name="rev-rating" :value="n" class="sr-only" :aria-label="t('shop.reviews.stars', { n })" />
              <span class="text-5xl" aria-hidden="true">★</span>
            </label>
          </div>
          <p class="mt-3 font-headline text-lg font-bold text-white" aria-live="polite">{{ t(`shop.reviews.r${hover || form.rating}`) }}</p>
        </fieldset>
      </div>

      <div v-if="status === 'sent'" role="status" class="flex flex-col items-start justify-center gap-4">
        <span class="material-symbols-outlined text-5xl text-primary" aria-hidden="true">check_circle</span>
        <p class="text-lg text-white">{{ t('shop.reviews.sent') }}</p>
        <AppButton type="button" variant="glass" @click="open = false; status = ''">{{ t('shop.reviews.close') }}</AppButton>
      </div>
      <form v-else class="space-y-5" @submit.prevent="submit">
        <div class="grid gap-5 sm:grid-cols-2">
          <div><label for="rev-name" class="mb-2">{{ t('shop.reviews.name') }}</label><input id="rev-name" v-model="form.name" required maxlength="100" autocomplete="name" /></div>
          <div><label for="rev-email" class="mb-2">{{ t('shop.reviews.email') }}</label><input id="rev-email" v-model="form.email" type="email" required autocomplete="email" /></div>
        </div>
        <div><label for="rev-title" class="mb-2">{{ t('shop.reviews.titleField') }}</label><input id="rev-title" v-model="form.title" maxlength="100" /></div>
        <div><label for="rev-body" class="mb-2">{{ t('shop.reviews.body') }}</label><textarea id="rev-body" v-model="form.body" required rows="5" maxlength="3000"></textarea></div>
        <p class="text-xs text-outline">{{ t('shop.reviews.privacy') }}</p>
        <p v-if="status === 'error'" role="alert" class="text-sm text-error">{{ t('shop.reviews.error') }}</p>
        <div class="flex flex-wrap items-center gap-3">
          <AppButton type="submit" :disabled="status === 'sending'">{{ t('shop.reviews.submit') }}</AppButton>
          <button type="button" class="px-4 py-3 text-sm text-on-surface-variant hover:text-white" @click="open = false">{{ t('shop.reviews.cancel') }}</button>
        </div>
      </form>
    </div>

    <ul v-if="reviews.length" class="mt-10 grid gap-5 md:grid-cols-2">
      <li v-for="(r, i) in reviews" :key="r.uuid || r.id || i" class="rounded-2xl border border-white/10 bg-white/5 p-6">
        <p class="text-primary" aria-hidden="true">{{ stars(Number(r.rating)) }}</p>
        <p v-if="r.title" class="mt-2 font-bold text-white">{{ r.title }}</p>
        <p class="mt-2 whitespace-pre-line text-on-surface-variant">{{ reviewText(r) }}</p>
        <p class="mt-4 text-xs font-bold tracking-widest text-outline uppercase">{{ r.reviewer?.name || r.reviewer_name || r.name }}</p>
      </li>
    </ul>
    <div v-if="hasMore" class="mt-8 text-center"><AppButton type="button" variant="glass" :disabled="loadingMore" @click="more">{{ t('shop.reviews.more') }}</AppButton></div>
  </section>
</template>
