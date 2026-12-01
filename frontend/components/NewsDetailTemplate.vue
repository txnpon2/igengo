<script setup lang="ts">
import type { Post, PostContentBlock } from '@project-data/content'

const props = defineProps<{ article: Post; catalog: Post[]; product?: boolean }>()
const { formatDate } = useContent()
const displayHeading = computed(() => props.article.detailHeading?.trim() || props.article.title)
const counts = computed(() => {
  const totals = new Map<string, number>()
  for (const news of props.catalog) totals.set(news.category, (totals.get(news.category) ?? 0) + 1)
  return [...totals].map(([category, count]) => ({
    category, count,
    label: props.product
      ? ({ enterprise: 'Enterprise Software', service: 'Service Development', ecommerce: 'E-Commerce' } as Record<string, string>)[category] ?? category
      : category,
  }))
})
const latest = computed(() => props.catalog.filter(item => item.slug !== props.article.slug).slice(0, 3))
const indexPath = (category?: string) => ({ path: props.product ? '/products' : '/news', query: category ? { category } : {} })
const itemPath = (item: Post) => (props.product ? '/products/' : '/news/') + encodeURIComponent(item.slug)
const origin = useRequestURL().origin
const canonicalUrl = computed(() => new URL(itemPath(props.article), origin).href)
const shareLinks = computed(() => {
  const url = encodeURIComponent(canonicalUrl.value)
  return [
    { name: 'Facebook', label: 'f', url: 'https://www.facebook.com/sharer/sharer.php?u=' + url },
    { name: 'LINE', label: 'LINE', url: 'https://social-plugins.line.me/lineit/share?url=' + url },
    { name: 'LinkedIn', label: 'in', url: 'https://www.linkedin.com/sharing/share-offsite/?url=' + url },
  ]
})
const shareStatus = ref('')
async function copyLink() {
  try {
    await navigator.clipboard.writeText(canonicalUrl.value)
    shareStatus.value = 'คัดลอกลิงก์แล้ว'
  } catch {
    shareStatus.value = canonicalUrl.value
  }
}
watch(() => props.article.slug, () => { shareStatus.value = '' })

type Photo = Extract<PostContentBlock, { type: 'photos' }>['photos'][number]
const previewDialog = ref<HTMLDialogElement>()
const previewPhoto = ref<Photo>()
function openPreview(photo: Photo) {
  previewPhoto.value = photo
  previewDialog.value?.showModal()
}
</script>

<template>
  <div class="min-h-screen bg-[#fbfcfc] text-[#082e2b] dark:bg-[#071710] dark:text-[#edf8f2]" :class="{ 'product-theme': product }">

    <div class="mx-auto max-w-[1320px] px-5 pb-12 pt-24 sm:px-9 lg:px-14">
      <nav aria-label="เส้นทางหน้าเว็บ" class="mb-7 flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
        <NuxtLink to="/" aria-label="หน้าแรก"><span aria-hidden="true">⌂</span></NuxtLink><span aria-hidden="true">›</span>
        <NuxtLink :to="indexPath()" class="shrink-0 font-bold text-current">{{ product ? 'ผลิตภัณฑ์และบริการ' : 'ข่าวสารและกิจกรรม' }}</NuxtLink>
        <span aria-hidden="true">›</span><span aria-current="page" class="truncate">{{ displayHeading }}</span>
      </nav>

      <div class="grid gap-8 lg:gap-12" :class="counts.length || latest.length ? 'lg:grid-cols-[minmax(0,1fr)_minmax(245px,0.43fr)]' : 'mx-auto max-w-4xl'">
        <article class="no-heading-bar min-w-0 space-y-7 break-words">
          <header v-if="displayHeading || article.category.trim() || article.publishedAt || article.author?.trim()" class="space-y-3" :class="{ 'product-intro': product }">
            <div v-if="article.category.trim() || article.publishedAt || article.author?.trim()" class="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <span v-if="article.category.trim()" class="rounded-full bg-[var(--detail-accent,#00c864)] px-3 py-1 font-bold text-[var(--detail-badge-text,#052c22)]">{{ counts.find(entry => entry.category === article.category)?.label || article.category }}</span>
              <span v-if="article.publishedAt" class="inline-flex items-center gap-1.5"><span aria-hidden="true">◷</span>{{ formatDate(article.publishedAt) }}</span>
              <span v-if="article.author?.trim()" class="inline-flex items-center gap-1.5"><span aria-hidden="true">·</span>โดย {{ article.author }}</span>
            </div>
            <h1 v-if="displayHeading" class="text-[clamp(1.75rem,3.2vw,3rem)] font-extrabold leading-[1.18] text-[var(--detail-accent,#008A45)] dark:text-[var(--detail-accent-dark,#00FF88)]">{{ displayHeading }}</h1>
          </header>

          <div v-if="article.blocks?.length" data-news-blocks class="space-y-6">
            <template v-for="(block, index) in article.blocks" :key="index">
              <NewsPhotoCarousel v-if="block.type === 'photos'" :photos="block.photos" :title="displayHeading" :eager="index === 0" @preview="openPreview" />
              <component v-else-if="block.type === 'heading'" :is="block.level" class="border-l-4 border-[var(--detail-accent,#008a45)] pl-3 text-xl font-bold text-[var(--detail-accent,#008a45)]">{{ block.text }}</component>
              <p v-else class="whitespace-pre-line leading-relaxed"><ContentLinks :text="block.text" /></p>
            </template>
          </div>
          <p v-if="article.body" class="whitespace-pre-line leading-relaxed"><ContentLinks :text="article.body" /></p>
          <dialog ref="previewDialog" class="m-auto max-w-[90vw] rounded-xl bg-white p-4 backdrop:bg-black/75">
            <form method="dialog" class="mb-2 text-right"><button class="rounded-lg border px-3 py-1" aria-label="ปิดรูปภาพ">×</button></form>
            <img v-if="previewPhoto" :src="previewPhoto.src" :alt="previewPhoto.alt || displayHeading" class="max-h-[75vh] max-w-full object-contain" />
            <p v-if="previewPhoto?.caption" class="mt-2">{{ previewPhoto.caption }}</p>
          </dialog>

          <div class="flex flex-wrap items-center gap-2 border-t border-current/10 pt-4" :class="{ 'product-share': product }">
            <span class="mr-3 text-sm font-bold">{{ product ? 'แชร์ผลิตภัณฑ์' : 'แชร์บทความนี้' }}</span>
            <button type="button" aria-label="คัดลอกลิงก์" class="inline-flex size-10 items-center justify-center rounded-xl border border-current/10" @click="copyLink"><span aria-hidden="true">↗</span></button>
            <a v-for="link in shareLinks" :key="link.name" :href="link.url" :aria-label="'แชร์ทาง ' + link.name" target="_blank" rel="noopener noreferrer" class="inline-flex size-10 items-center justify-center rounded-xl border border-current/10 text-xs font-extrabold">{{ link.label }}</a>
            <span role="status" class="break-all text-xs">{{ shareStatus }}</span>
          </div>
        </article>

        <aside v-if="counts.length || latest.length" class="space-y-5 self-start lg:sticky lg:top-24">
          <nav v-if="counts.length" :aria-label="product ? 'หมวดหมู่สินค้า' : 'หมวดหมู่ข่าว'" class="rounded-2xl border border-current/10 bg-white p-4 shadow-sm dark:bg-white/5 sm:p-5">
            <h2 class="mb-3 border-l-4 border-[var(--detail-line,#00c864)] pl-3 text-lg font-extrabold">{{ product ? 'หมวดหมู่สินค้า' : 'หมวดหมู่ข่าว' }}</h2>
            <NuxtLink :to="indexPath()" class="flex justify-between gap-3 border-t border-current/10 px-3 py-2.5 text-sm font-bold">ทั้งหมด<span class="rounded-full bg-current/5 px-2">{{ catalog.length }}</span></NuxtLink>
            <NuxtLink v-for="entry in counts" :key="entry.category" :to="indexPath(entry.category)" class="flex justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold hover:bg-[var(--detail-soft,#10b9811a)]" :class="{ 'bg-[var(--detail-soft,#10b98126)]': entry.category === article.category }">
              {{ entry.label }}<span class="rounded-full bg-current/5 px-2">{{ entry.count }}</span>
            </NuxtLink>
          </nav>
          <nav v-if="latest.length" :aria-label="product ? 'ผลิตภัณฑ์อื่น' : 'ข่าวล่าสุด'" class="space-y-3 rounded-2xl border border-current/10 bg-white p-4 shadow-sm dark:bg-white/5 sm:p-5">
            <h2 class="border-l-4 border-[var(--detail-line,#00c864)] pl-3 text-lg font-extrabold">{{ product ? 'ผลิตภัณฑ์อื่น' : 'ข่าวล่าสุด' }}</h2>
            <NuxtLink v-for="item in latest" :key="itemPath(item)" :to="itemPath(item)" class="flex items-center gap-3 border-t border-current/10 pt-3">
              <img v-if="item.image" :src="item.image" alt="" loading="lazy" class="h-14 w-20 rounded-lg object-cover">
              <span class="flex-1 text-sm font-bold">{{ item.title }}<span v-if="item.publishedAt" class="mt-1 block text-xs font-normal opacity-75">{{ formatDate(item.publishedAt) }}</span></span>
              <span aria-hidden="true">→</span>
            </NuxtLink>
          </nav>
        </aside>
      </div>


      <nav v-if="$slots.navigation" aria-label="ข่าวก่อนหน้าและถัดไป" class="mt-6 flex flex-wrap justify-between gap-4 border-t border-current/10 pt-4 text-sm font-bold">
        <slot name="navigation" />
      </nav>
    </div>

  </div>
</template>

<style scoped>
.product-theme {
  background: linear-gradient(180deg, var(--product-surface), transparent 25rem), #fbfcfc;
}
.product-theme .product-intro {
  border-bottom: 1px solid var(--product-border);
  padding-bottom: 1.25rem;
}
.product-theme aside nav {
  border-color: var(--product-border);
}
.product-theme aside h2,
.product-theme aside a:hover {
  color: var(--detail-accent);
}
.product-theme .product-share {
  border-color: var(--product-border);
}
.product-theme .product-share :is(a, button) {
  border-color: var(--product-border);
  background-color: var(--product-surface);
  color: var(--detail-accent);
}
.product-theme .product-share :is(a, button):hover {
  background-color: var(--detail-soft);
}
</style>