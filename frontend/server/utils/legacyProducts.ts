import type { Category, Product } from '@project-data/content'
import { products as existingProducts } from '@project-data/mock'
import savedDetails from '@project-data/product-details-import.json'
import { mapLegacyContent, resolveLegacyAsset, type LegacyContentBlock } from './legacyNews'

interface LegacyProduct {
  documentId: string
  name: string
  slug?: string
  detailRoute?: string
  category: string
  shortDesc: string
  fullDetails?: string
  features?: unknown[]
  image?: { url: string }
  fallbackImageUrl?: string
  blocks?: LegacyContentBlock[] | null
}

const categoryByName: Record<string, Category> = {
  'Enterprise Software': 'enterprise',
  'Service Development': 'service',
  'E-Commerce': 'ecommerce',
}
const defaultsBySlug = new Map(savedDetails.map(({ slug, blocks }) => [slug, blocks as LegacyContentBlock[]]))
const existingBySlug = new Map(existingProducts.map(product => [product.slug, product]))

export async function getLegacyProducts(apiUrl: string, mediaUrl: string, siteUrl: string): Promise<Product[]> {
  const products: Product[] = []
  for (let page = 1; ; page++) {
    const response = await $fetch<{ data: LegacyProduct[]; meta: { pagination: { pageCount: number } } }>(
      apiUrl.replace(/\/$/, '') + '/api/products', {
        timeout: 3500,
        retry: 0,
        cache: 'no-store',
        query: { status: 'published', populate: 'image', sort: 'sortOrder:asc,id:desc', 'pagination[page]': page, 'pagination[pageSize]': 100 },
      },
    )
    for (const item of response.data) {
      const slug = item.detailRoute?.match(/^\/products\/([^/?#]+)$/)?.[1] || item.slug || item.documentId
      const existing = existingBySlug.get(slug)
      const sections = item.blocks ?? defaultsBySlug.get(slug)
      const hero = sections?.find(section => section.type === 'hero' && section.visible !== false)?.data
      const image = resolveLegacyAsset(item.image?.url || item.fallbackImageUrl, mediaUrl, siteUrl)
      const features = item.features?.filter((feature): feature is string => typeof feature === 'string')
      products.push({
        slug,
        title: item.name,
        code: existing?.code ?? item.name,
        category: categoryByName[item.category] ?? 'enterprise',
        audience: existing?.audience ?? '',
        summary: item.shortDesc,
        features: features ?? [],
        highlights: features ?? [],
        core: existing?.core,
        icon: existing?.icon,
        deploy: existing?.deploy,
        image: image || undefined,
        detailHeading: hero?.title?.trim() || undefined,
        detailAccent: hero?.accent && /^#[a-f0-9]{6}$/i.test(hero.accent) ? hero.accent : undefined,
        detailBody: sections == null ? item.fullDetails || item.shortDesc : undefined,
        detailBlocks: sections == null
          ? image ? [{ type: 'photos', photos: [{ src: image, alt: item.name }] }] : []
          : mapLegacyContent(sections, mediaUrl, siteUrl),
      })
    }
    if (page >= response.meta.pagination.pageCount) return products
  }
}
