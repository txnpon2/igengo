<script setup lang="ts">
import type { Post, Product } from '@project-data/content'
import { productAccent } from '@project-data/productTheme'

const props = defineProps<{ slug: string }>()
const { data: catalog, error } = await useLiveProducts()
const product = computed(() => catalog.value.find(item => item.slug === props.slug))
if (error.value) throw error.value
if (!product.value) throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })

function toArticle(item: Product): Post {
  return {
    slug: item.slug,
    title: item.title,
    detailHeading: item.detailHeading,
    category: item.category,
    excerpt: item.summary,
    body: item.detailBody ?? (item.detailBlocks === undefined ? item.summary : ''),
    blocks: item.detailBlocks,
    image: item.image || item.icon || '',
    publishedAt: '',
  }
}
const article = computed(() => product.value && toArticle(product.value))
const related = computed(() => catalog.value.map(toArticle))
const accent = computed(() => productAccent(product.value))
const theme = computed(() => {
  const color = accent.value
  return {
    '--detail-accent': `color-mix(in srgb, ${color} 78%, #101b27)`,
    '--detail-accent-dark': `color-mix(in srgb, ${color} 45%, white)`,
    '--detail-line': color,
    '--detail-badge-text': '#fff',
    '--detail-soft': `${color}19`,
    '--product-border': `${color}3d`,
    '--product-surface': `${color}0a`,
  }
})
useSeoMeta({
  title: () => product.value?.detailHeading || product.value?.title || 'ผลิตภัณฑ์และบริการ',
  description: () => product.value?.summary,
  ogImage: () => product.value?.image,
})
</script>

<template>
  <NewsDetailTemplate v-if="article" :article="article" :catalog="related" :style="theme" product />
  <section v-else class="wrap py-16">
    <h1 class="text-2xl">ผลิตภัณฑ์นี้ไม่ได้เผยแพร่อยู่ในขณะนี้</h1>
    <NuxtLink to="/products" class="mt-4 inline-block underline">กลับไปดูผลิตภัณฑ์</NuxtLink>
  </section>
</template>
