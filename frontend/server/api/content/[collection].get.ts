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
  const { strapiInternalUrl } = useRuntimeConfig(event)
  if (!strapiInternalUrl) return { data: null }
  return $fetch(`${strapiInternalUrl.replace(/\/$/, '')}/api/${collections[collection]}`, { timeout: 10000 })
})
