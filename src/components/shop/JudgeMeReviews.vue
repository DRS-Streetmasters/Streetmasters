<script setup>
import { onMounted, onBeforeUnmount, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({ productId: { type: String, required: true }, title: { type: String, required: true } })
const { t } = useI18n()
const src = import.meta.env.VITE_JUDGEME_SCRIPT_SRC
const numericId = computed(() => props.productId.split('/').pop())
let script

// shortcut: Judge.me documents no SPA re-init, so the script is re-added on each mount to rescan the DOM; upgrade if Judge.me exposes an init call.
onMounted(() => {
  if (!src) return
  script = document.createElement('script')
  script.src = src
  script.async = true
  document.head.append(script)
})
onBeforeUnmount(() => script?.remove())
</script>

<template>
  <section v-if="src" class="mt-20 border-t border-white/10 pt-10" aria-labelledby="product-reviews">
    <h2 id="product-reviews" class="mb-6 font-headline text-2xl font-bold">{{ t('shop.reviews') }}</h2>
    <div class="jdgm-widget jdgm-review-widget jdgm-outside-widget" :data-id="numericId" :data-product-title="title"></div>
  </section>
</template>
