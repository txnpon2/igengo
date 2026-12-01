export function useLiveNews() {
  return useLiveContent('published-news', useContent().getPosts)
}

export function useLiveProducts() {
  return useLiveContent('published-product-details', useContent().getProducts)
}

function useLiveContent<T>(key: string, load: () => Promise<T[]>) {
  const content = useAsyncData(key, load, { default: (): T[] => [] })
  let timer: ReturnType<typeof setInterval>
  let running = false

  async function sync() {
    if (document.hidden || running) return
    running = true
    try {
      content.data.value = await load()
    } catch {
      // Keep the last successful response during a temporary outage.
    } finally {
      running = false
    }
  }

  onMounted(() => {
    timer = setInterval(sync, 3000)
    document.addEventListener('visibilitychange', sync)
  })
  onUnmounted(() => {
    clearInterval(timer)
    document.removeEventListener('visibilitychange', sync)
  })
  return content
}
