<script setup lang="ts">
const route = useRoute()
const isAdmin = computed(() => route.path.replace(/\/$/, '') === '/admin')
</script>

<template>
  <a href="#main" class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
    ข้ามไปยังเนื้อหา
  </a>
  <SiteHeader v-if='!isAdmin' />
  <main id="main"><NuxtPage /></main>
  <SiteFooter v-if='!isAdmin' />
  <!-- Global Apple-Style Popups -->
  <AppleProductModal v-if='!isAdmin' />
  <AppleInfoModal v-if='!isAdmin' />
</template>
