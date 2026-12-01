<script setup lang="ts">
const props = defineProps<{ text: string }>()

function safeHref(value: string): string | undefined {
  if (/[\s\\\u0000-\u001f\u007f]/.test(value)) return
  if (/^(?:\/(?!\/)|#)/.test(value)) return value
  if (/^tel:\+?[\d().-]+$/i.test(value)) return value
  if (/^mailto:[^@\s]+@[^@\s]+$/i.test(value)) return value
  if (!/^https?:\/\//i.test(value)) return
  try {
    const url = new URL(value)
    if (!url.username && !url.password) return url.href
  } catch {
    // Leave malformed links as text.
  }
}

const parts = computed(() => {
  const source = props.text
  const parts: { text: string; href?: string }[] = []
  const links = /\[([^\]\n]+)\]\(([^\s()]+(?:\([^\s()]*\)[^\s()]*)*)\)|\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+\b/g
  let start = 0
  for (const match of source.matchAll(links)) {
    const index = match.index
    const [raw, label, destination] = match
    const href = safeHref(destination ?? 'mailto:' + raw)
    if (index > start) parts.push({ text: source.slice(start, index) })
    parts.push({ text: href && label ? label : raw, href })
    start = index + raw.length
  }
  if (start < source.length) parts.push({ text: source.slice(start) })
  return parts
})
</script>

<template>
  <template v-for="(part, index) in parts" :key="index"><a v-if="part.href" :href="part.href" class="font-medium underline underline-offset-2 hover:text-[var(--detail-accent,#008a45)]">{{ part.text }}</a><template v-else>{{ part.text }}</template></template>
</template>
