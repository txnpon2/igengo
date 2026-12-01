<script setup lang="ts">
const { cmsAdminUrl, legacyNewsAdminUrl } = useRuntimeConfig().public
if (legacyNewsAdminUrl) await navigateTo(legacyNewsAdminUrl, { external: true })
const { formatDate, getProducts } = useContent()
const { data: posts, refresh, status } = await useLiveNews()
const { data: products } = await useAsyncData('admin-product-count', getProducts)
const contentManager = cmsAdminUrl.replace(/\/$/, '') + '/content-manager/collection-types'
const newsEditor = contentManager + '/api::post.post'
const productEditor = contentManager + '/api::product.product'

useSeoMeta({ title: 'จัดการเว็บไซต์', robots: 'noindex, nofollow' })
</script>

<template>
  <div class="min-h-screen bg-[#f0f6f2] text-[#16362a] md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
    <aside class="border-b border-[#cfe1d6] bg-[#fcfdfc] px-5 py-6 md:min-h-screen md:border-b-0 md:border-r">
      <div class="flex items-center gap-3 font-bold">
        <span class="h-2.5 w-2.5 rounded-full bg-[#16834A]" aria-hidden="true"></span>
        IGENCO Admin
      </div>
      <nav aria-label="จัดการเว็บไซต์" class="mt-5 grid gap-1 text-sm">
        <NuxtLink to="/admin" aria-current="page" class="rounded-lg bg-[#d9eee1] px-3 py-2.5 font-semibold">ภาพรวมระบบ</NuxtLink>
        <a :href="newsEditor" class="rounded-lg px-3 py-2.5 hover:bg-[#edf6f0]">จัดการข่าวและกิจกรรม</a>
        <a :href="productEditor" class="rounded-lg px-3 py-2.5 hover:bg-[#edf6f0]">จัดการสินค้าและบริการ</a>
        <a :href="cmsAdminUrl" class="rounded-lg px-3 py-2.5 hover:bg-[#edf6f0]">เปิด Strapi</a>
        <NuxtLink to="/" class="rounded-lg px-3 py-2.5 hover:bg-[#edf6f0]">เปิดหน้าเว็บไซต์</NuxtLink>
      </nav>
    </aside>

    <div class="mx-auto w-full max-w-6xl px-5 py-8 sm:px-10 sm:py-12">
      <header class="flex flex-wrap items-center justify-between gap-4 border-b border-[#cfe1d6] pb-5">
        <h1 class="text-2xl font-bold text-[#16362a] sm:text-3xl">ภาพรวมระบบจัดการเว็บไซต์</h1>
        <button type="button" :disabled="status === 'pending'" class="rounded-lg border border-[#adc9b8] bg-white px-4 py-2 text-sm font-semibold hover:bg-[#e5f4eb] disabled:opacity-60" @click="refresh()">รีเฟรชข่าว</button>
      </header>

      <dl class="mt-6 grid gap-4 sm:grid-cols-2">
        <div class="rounded-2xl border border-[#cae5d4] bg-white p-5">
          <dt class="text-sm text-[#496555]">ข่าวและกิจกรรมที่เผยแพร่</dt>
          <dd class="mt-1 text-3xl font-bold">{{ posts.length }}</dd>
        </div>
        <div class="rounded-2xl border border-[#cae5d4] bg-white p-5">
          <dt class="text-sm text-[#496555]">สินค้าและบริการในแคตตาล็อก</dt>
          <dd class="mt-1 text-3xl font-bold">{{ products?.length ?? '—' }}</dd>
        </div>
      </dl>

      <section aria-labelledby="published-heading" class="mt-6 rounded-2xl border border-[#cae5d4] bg-white p-5 sm:p-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <h2 id="published-heading" class="text-lg font-bold text-[#16362a]">ข่าวที่เผยแพร่</h2>
          <a :href="newsEditor + '/create'" class="rounded-lg bg-[#12663c] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0d5030]">+ สร้างข่าวใหม่</a>
        </div>
        <p class="mt-2 text-sm text-[#496555]">ลงชื่อเข้าใช้ Strapi เพื่อแก้ไข บันทึกฉบับร่าง หรือเผยแพร่ข่าว</p>
        <p v-if="status === 'error'" role="status" class="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">โหลดข่าวไม่ได้ ลองรีเฟรชอีกครั้ง</p>
        <p v-else-if="!posts.length" class="mt-4 text-sm text-[#496555]">ยังไม่มีข่าวที่เผยแพร่</p>
        <ul v-else class="mt-4 divide-y divide-[#e1ece5]">
          <li v-for="post in posts" :key="post.documentId ?? post.slug" class="flex flex-wrap items-center justify-between gap-2 py-3">
            <div class="min-w-0">
              <NuxtLink :to="'/news/' + encodeURIComponent(post.slug)" class="font-semibold hover:underline">{{ post.title }}</NuxtLink>
              <p class="text-xs text-[#496555]">{{ formatDate(post.publishedAt) }} · {{ post.category }}</p>
            </div>
            <a :href="post.documentId ? newsEditor + '/' + encodeURIComponent(post.documentId) : newsEditor" :aria-label="'แก้ไข ' + post.title" class="rounded-lg px-3 py-1.5 text-sm font-semibold text-[#12663c] hover:bg-[#e5f4eb]">แก้ไข</a>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
