<script setup lang="ts">
import type { PostContentBlock } from '@project-data/content'

type Photo = Extract<PostContentBlock, { type: 'photos' }>['photos'][number]
const props = defineProps<{ photos: Photo[]; title: string; eager?: boolean }>()
const emit = defineEmits<{ preview: [photo: Photo] }>()
const currentIndex = ref(0)
const currentPhoto = computed(() => props.photos[currentIndex.value])
const photoOrder = computed(() => JSON.stringify(props.photos.map(photo => photo.src)))
watch(photoOrder, () => { currentIndex.value = 0 })

function move(step: number) {
  currentIndex.value = (currentIndex.value + step + props.photos.length) % props.photos.length
}
</script>

<template>
  <figure v-if="currentPhoto" class="mx-auto max-w-2xl">
    <div class="relative" @keydown.left.prevent="photos.length > 1 && move(-1)" @keydown.right.prevent="photos.length > 1 && move(1)">
      <button type="button" aria-label="ขยายรูปประกอบข่าว" class="block w-full overflow-hidden rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0c6254]" @click="emit('preview', currentPhoto)">
        <img :src="currentPhoto.src" :alt="currentPhoto.alt || title" :loading="eager || currentIndex > 0 ? 'eager' : 'lazy'" class="mx-auto max-h-[38rem] w-full object-contain" />
      </button>
      <template v-if="photos.length > 1">
        <button type="button" aria-label="รูปก่อนหน้า" class="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#143c31]/90 text-2xl text-white hover:bg-[#143c31] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16834A]" @click="move(-1)">‹</button>
        <button type="button" aria-label="รูปถัดไป" class="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-[#143c31]/90 text-2xl text-white hover:bg-[#143c31] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16834A]" @click="move(1)">›</button>
        <span aria-live="polite" class="pointer-events-none absolute bottom-3 right-3 rounded-full bg-[#143c31]/90 px-3 py-1 text-xs text-white">{{ currentIndex + 1 }} / {{ photos.length }}</span>
      </template>
    </div>
    <figcaption v-if="currentPhoto.caption" class="mt-2 text-center text-sm text-slate-600">{{ currentPhoto.caption }}</figcaption>
  </figure>
</template>
