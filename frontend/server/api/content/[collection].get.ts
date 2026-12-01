const collections: Record<string, string> = {
  products: 'products',
  posts: 'posts',
  'case-studies': 'case-studies',
}

export default defineEventHandler(async (event) => {
  const collection = getRouterParam(event, 'collection') ?? ''
  if (!Object.hasOwn(collections, collection)) {
    throw createError({ statusCode: 404, statusMessage: 'Unknown content collection' })
  }
  const config = useRuntimeConfig(event)
  if (collection === 'posts' && config.legacyNewsApiUrl) {
    return { data: await getLegacyNews(config.legacyNewsApiUrl, config.legacyNewsMediaUrl, config.legacyNewsSiteUrl) }
  }
  if (collection === 'products' && config.legacyNewsApiUrl) {
    return { data: await getLegacyProducts(config.legacyNewsApiUrl, config.legacyNewsMediaUrl, config.legacyNewsSiteUrl) }
  }
  const { strapiInternalUrl } = config
  if (!strapiInternalUrl) return { data: null }
  return $fetch(`${strapiInternalUrl}/api/${collections[collection]}`, { timeout: 5000 })
})
