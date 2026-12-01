<script setup lang="ts">
import type { Post } from '@project-data/content'

const props = withDefaults(defineProps<{ posts: Post[]; category?: string; excludedSlug?: string }>(), {
  category: '',
  excludedSlug: '',
})
const counts = computed(() => {
  const counts = new Map<string, number>()
  for (const post of props.posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1)
  return [...counts]
})
const related = computed(() => {
  const others = props.posts.filter(post => post.slug !== props.excludedSlug)
  return [...others.filter(post => post.category === props.category), ...others.filter(post => post.category !== props.category)].slice(0, 3)
})
</script>

<template>
  <aside class="space-y-4 self-start" aria-label="สำรวจข่าว">
    <nav class="rounded-xl border border-[#d6e5de] bg-white p-5" aria-label="หมวดหมู่ข่าว">
      <h2 class="border-l-2 border-[#16834A] pl-3 text-base font-bold text-[#16483b]">หมวดหมู่ข่าว</h2>
      <ul class="mt-3 space-y-1 text-sm">
        <li>
          <NuxtLink to="/news" class="flex justify-between gap-3 rounded-md px-2 py-2 hover:bg-[#edf7f1]" :class="{ 'bg-[#e0f0e8] font-semibold': !category && !excludedSlug }">
            <span>ทั้งหมด</span><span>{{ posts.length }}</span>
          </NuxtLink>
        </li>
        <li v-for="[name, count] in counts" :key="name">
          <NuxtLink :to="{ path: '/news', query: { category: name } }" class="flex justify-between gap-3 rounded-md px-2 py-2 hover:bg-[#edf7f1]" :class="{ 'bg-[#e0f0e8] font-semibold': category === name }">
            <span>{{ name }}</span><span>{{ count }}</span>
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <section v-if="excludedSlug && related.length" class="rounded-xl border border-[#d6e5de] bg-white p-5">
      <h2 class="border-l-2 border-[#16834A] pl-3 text-base font-bold text-[#16483b]">ข่าวที่เกี่ยวข้อง</h2>
      <ul class="mt-3 divide-y divide-[#e4ece7]">
        <li v-for="post in related" :key="post.slug">
          <NuxtLink :to="'/news/' + encodeURIComponent(post.slug)" class="group flex items-center gap-3 py-3 text-sm font-semibold text-[#16483b] hover:underline">
            <img :src="post.image" alt="" loading="lazy" class="h-12 w-16 shrink-0 rounded-md object-cover" />
            <span class="line-clamp-3">{{ post.title }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </aside>
</template>
