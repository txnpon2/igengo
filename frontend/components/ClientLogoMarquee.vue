<script setup lang="ts">
import { clientLogos } from '@project-data/clientLogos'

const { locale, t } = useLocale()
const batchSize = 5
const offset = ref(0)
const activeLogos = computed(() => Array.from({ length: batchSize }, (_, index) =>
  clientLogos[(offset.value + index) % clientLogos.length],
))
let timer: ReturnType<typeof setInterval> | undefined
let preference: MediaQueryList | undefined

function syncMotion() {
  clearInterval(timer)
  if (!preference?.matches) {
    timer = setInterval(() => {
      offset.value = (offset.value + batchSize) % clientLogos.length
    }, 3500)
  }
}

onMounted(() => {
  preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  preference.addEventListener('change', syncMotion)
  syncMotion()
})
onUnmounted(() => {
  clearInterval(timer)
  preference?.removeEventListener('change', syncMotion)
})
</script>

<template>
  <!-- Apple Store Style Client Logo Section with Refined, Sleek Dimensions & Header -->
  <section id="clients"
    class="relative w-full overflow-hidden bg-white pt-8 pb-10 sm:pt-12 sm:pb-14 border-b border-slate-100 select-none"
    aria-label="กลุ่มผู้ใช้ผลิตภัณฑ์ IGENCO"
  >
    <!-- Section Header (Modern, Prominent & Elegant) -->
    <div class="wrap text-center mb-7 sm:mb-9 relative">
      <!-- Eyebrow Pill with Pulsing Indicator -->
      <div class="section-eyebrow mb-3">
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16834A] opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-[#16834A]"></span>
        </span>
        <span>{{ t('clients.badge') }}</span>
      </div>

      <!-- Main Headline with Ambient Glow and Dual-tone Gradient Accent -->
      <div class="relative block">
        <div class="absolute -top-6 left-1/2 -translate-x-1/2 w-80 h-24 bg-[#16834A]/8 rounded-full blur-2xl pointer-events-none"></div>
        <h2 class="relative text-xl sm:text-2xl lg:text-3xl font-extrabold font-heading text-[#171717] tracking-tight leading-snug">
          <template v-if="locale === 'th'">
            กลุ่มผู้ใช้<span class="text-gradient-emerald">ผลิตภัณฑ์</span>
          </template>
          <template v-else>
            Our Valued <span class="text-gradient-emerald">Clients</span>
          </template>
        </h2>
      </div>

      <p class="mt-2 text-xs sm:text-sm text-slate-600 font-normal leading-relaxed tracking-apple-body max-w-xl mx-auto">
        {{ t('clients.sub') }}
      </p>
    </div>

        <div class="wrap">
      <div class="rounded-2xl border border-slate-100 bg-white p-5 sm:p-8">
        <ul class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 motion-reduce:hidden">
          <li v-for="(logo, index) in activeLogos" :key="index" class="flex h-24 items-center justify-center sm:h-32">
            <Transition name="blur-focus" mode="out-in">
              <img v-if="logo" :key="logo.id" :src="logo.image" :alt="logo.name" :title="logo.name" decoding="async" class="max-h-full max-w-full object-contain p-3" />
            </Transition>
          </li>
        </ul>
        <ul class="hidden grid-cols-2 gap-4 motion-reduce:grid sm:grid-cols-3 md:grid-cols-5">
          <li v-for="logo in clientLogos" :key="logo.id" class="flex h-24 items-center justify-center sm:h-32">
            <img :src="logo.image" :alt="logo.name" :title="logo.name" loading="lazy" class="max-h-full max-w-full object-contain p-3" />
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Blur-to-Focus Crossfade Transition */
.blur-focus-enter-active {
  transition:
    opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.blur-focus-leave-active {
  transition:
    opacity 0.45s ease-in,
    transform 0.45s ease-in,
    filter 0.45s ease-in;
}

.blur-focus-enter-from {
  opacity: 0;
  transform: scale(0.92);
  filter: blur(8px);
}

.blur-focus-enter-to {
  opacity: 1;
  transform: scale(1);
  filter: blur(0px);
}

.blur-focus-leave-from {
  opacity: 1;
  transform: scale(1);
  filter: blur(0px);
}

.blur-focus-leave-to {
  opacity: 0;
  transform: scale(0.94);
  filter: blur(8px);
}
</style>
