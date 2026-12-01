<script setup lang="ts">
const route = useRoute()
const { formatDate } = useContent()
const { data: posts, error, refresh } = await useLiveNews()
const category = computed(() => typeof route.query.category === 'string' ? route.query.category : '')
const positions = computed(() => new Map(posts.value.map((post, index) => [post.slug, index + 1])))
const categories = computed(() => [...new Set(posts.value.map(post => post.category))])
const matching = computed(() => category.value ? posts.value.filter(post => post.category === category.value) : posts.value)
const pageSize = 3
const totalPages = computed(() => Math.max(1, Math.ceil(matching.value.length / pageSize)))
const page = computed(() => Math.min(totalPages.value, Math.max(1, Number.parseInt(String(route.query.page), 10) || 1)))
const displayed = computed(() => matching.value.slice((page.value - 1) * pageSize, page.value * pageSize))
const listPath = (name: string, number = 1) => ({
  path: '/news',
  query: { category: name || undefined, page: number > 1 ? String(number) : undefined },
})
const newsPath = (slug: string) => '/news/' + encodeURIComponent(slug)
useSeoMeta({ title: 'ข่าวสารและกิจกรรม', description: 'ติดตามข่าวสารและกิจกรรมของบริษัท ไอเจนโก้ จำกัด' })
</script>

<template>
  <section id="news" class="mx-auto max-w-[1440px] px-5 py-12 text-[#082e2b] sm:px-10 sm:py-16 lg:px-16">
    <header class="mb-8">
      <h1 class="text-3xl font-extrabold sm:text-4xl">ข่าวสารและกิจกรรม<span class="text-[#008a45]">ล่าสุด</span></h1>
      <p class="mt-2 text-sm text-slate-600">ติดตามความเคลื่อนไหว ผลงาน และข่าวประชาสัมพันธ์ของ IGENCO</p>
    </header>
    <nav aria-label="หมวดหมู่ข่าว" class="mb-8 flex flex-wrap gap-2">
      <NuxtLink v-for="name in ['', ...categories]" :key="name" :to="listPath(name)" :aria-current="category === name ? 'true' : undefined" class="rounded-full border border-emerald-900/15 px-4 py-2 text-sm font-semibold hover:bg-emerald-50" :class="{ 'bg-emerald-100': category === name }">{{ name || 'ทั้งหมด' }}</NuxtLink>
    </nav>
    <div v-if="error && !posts.length" class="rounded-3xl border border-current/10 p-8">
      <p role="status">โหลดข่าวไม่สำเร็จ</p>
      <button type="button" class="mt-3 text-sm font-bold underline" @click="refresh()">ลองอีกครั้ง</button>
    </div>
    <p v-else-if="!displayed.length" class="rounded-3xl border border-current/10 p-8">ไม่พบข่าวในหมวดหมู่นี้</p>
    <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <article v-for="item in displayed" :key="item.slug" class="group flex flex-col overflow-hidden rounded-3xl border border-current/10 bg-white transition duration-300 hover:border-emerald-500 hover:shadow-lg">
        <NuxtLink :to="newsPath(item.slug)" :aria-label="item.title" class="relative block aspect-[16/10] overflow-hidden bg-slate-100">
          <img :src="item.image" alt="" class="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
          <span class="absolute left-3 top-3 rounded-full bg-[#022c22]/90 px-3 py-1 text-xs font-bold text-white">{{ item.category }}</span>
          <span class="absolute right-3 top-3 rounded-full bg-[#022c22]/90 px-3 py-1 text-xs font-bold tabular-nums text-white" :aria-label="'ลำดับข่าว ' + positions.get(item.slug)">{{ positions.get(item.slug) }}</span>
        </NuxtLink>
        <div class="grow space-y-3 p-6">
          <p class="text-xs text-slate-600"><time :datetime="item.publishedAt">{{ formatDate(item.publishedAt) }}</time><template v-if="item.readTime"> · {{ item.readTime }}</template></p>
          <h2 class="text-xl font-bold leading-snug group-hover:text-[#008a45]"><NuxtLink :to="newsPath(item.slug)">{{ item.title }}</NuxtLink></h2>
          <p class="line-clamp-3 text-sm text-slate-600">{{ item.excerpt }}</p>
        </div>
        <div class="border-t border-current/10 px-6 py-4">
          <NuxtLink :to="newsPath(item.slug)" class="inline-flex rounded-xl bg-[#c6f3d9] px-4 py-2 text-sm font-bold hover:bg-[#a6eac4]">อ่านบทความเต็ม ↗</NuxtLink>
        </div>
      </article>
    </div>
    <nav v-if="totalPages > 1" aria-label="เปลี่ยนหน้าข่าว" class="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-current/10 pt-4 text-sm">
      <span>แสดงข่าว {{ (page - 1) * pageSize + 1 }}–{{ Math.min(page * pageSize, matching.length) }} จาก {{ matching.length }} รายการ</span>
      <div class="flex items-center gap-3">
        <NuxtLink v-if="page > 1" :to="listPath(category, page - 1)" aria-label="หน้าก่อนหน้า" class="rounded-lg border px-3 py-1">‹</NuxtLink>
        <span>{{ page }} / {{ totalPages }}</span>
        <NuxtLink v-if="page < totalPages" :to="listPath(category, page + 1)" aria-label="หน้าถัดไป" class="rounded-lg border px-3 py-1">›</NuxtLink>
      </div>
    </nav>
  </section>
</template>
