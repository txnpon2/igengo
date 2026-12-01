<script setup lang="ts">
const route = useRoute()
const { data: catalog, error } = await useLiveNews()
const slug = computed(() => String(route.params.slug))
const article = computed(() => catalog.value.find(item => item.slug === slug.value)
  ?? catalog.value.find(item => slug.value === 'iso-29110-renewal' && item.slug === 'genco-iso-iec-29110-certification'))
if (error.value) throw error.value
if (!article.value) throw createError({ statusCode: 404, statusMessage: 'News article not found', fatal: true })

const index = computed(() => article.value ? catalog.value.indexOf(article.value) : -1)
const previous = computed(() => index.value > 0 ? catalog.value[index.value - 1] : undefined)
const next = computed(() => index.value >= 0 ? catalog.value[index.value + 1] : undefined)
const heading = computed(() => article.value?.detailHeading || article.value?.title)
useSeoMeta({
  title: () => heading.value || 'ข่าวสาร',
  description: () => article.value?.excerpt,
  ogTitle: () => heading.value,
  ogImage: () => article.value?.image,
})
</script>

<template>
  <NewsDetailTemplate v-if="article" :article="article" :catalog="catalog">
    <template v-if="previous || next" #navigation>
      <NuxtLink v-if="previous" :to="'/news/' + encodeURIComponent(previous.slug)">← {{ previous.title }}</NuxtLink>
      <NuxtLink v-if="next" :to="'/news/' + encodeURIComponent(next.slug)" class="ml-auto">{{ next.title }} →</NuxtLink>
    </template>
  </NewsDetailTemplate>
  <section v-else class="wrap py-16">
    <h1 class="text-2xl">ข่าวนี้ไม่ได้เผยแพร่อยู่ในขณะนี้</h1>
    <NuxtLink to="/news" class="mt-4 inline-block underline">กลับไปหน้าข่าว</NuxtLink>
  </section>
</template>
