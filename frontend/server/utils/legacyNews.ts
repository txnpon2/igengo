import type { Post, PostContentBlock } from '@project-data/content'

export interface LegacyContentBlock {
  type: string
  visible?: boolean
  data?: {
    title?: string
    text?: string
    accent?: string
    level?: 'h2' | 'h3'
    media?: { url: string; alt?: string; caption?: string }[]
  }
}

interface LegacyNewsEditor {
  slug?: string
  legacyId?: number
  blocks?: LegacyContentBlock[]
}

interface LegacyNews extends LegacyNewsEditor {
  documentId: string
  title: string
  category?: string
  excerpt?: string
  content?: string
  dateText?: string
  readTime?: string
  publishedAt: string
  coverImage?: { url: string }
  fallbackImageUrl?: string
  detail?: { author?: string | { name?: string }; detailHeading?: string; fullContent?: string[]; newsEditor?: LegacyNewsEditor }
}

const thaiMonths = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
]

const previousSlugs: Record<number, string> = {
  1: 'genco-iso-iec-29110-certification',
  2: 'igenco-8th-anniversary-charity',
  3: 'i-serff-training-day',
}

function newsDate(dateText: string | undefined, publishedAt: string) {
  const match = dateText?.trim().match(/^(\d{1,2})\s+(\S+)\s+(\d{4})$/)
  if (!match) return publishedAt

  const day = Number(match[1])
  const month = thaiMonths.indexOf(match[2]!)
  const year = Number(match[3]) - (Number(match[3]) >= 2400 ? 543 : 0)
  if (month < 0 || day < 1 || day > 31) return publishedAt

  const date = new Date(Date.UTC(year, month, day))
  return date.getUTCMonth() === month ? date.toISOString() : publishedAt
}

export function resolveLegacyAsset(value: string | undefined, mediaUrl: string, siteUrl: string) {
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  if (!/^\/(?!\/)/.test(value) || value.includes('\\')) return ''
  const base = value.startsWith('/uploads/') ? mediaUrl : siteUrl
  return base ? new URL(value, base).href : ''
}

export function mapLegacyContent(blocks: LegacyContentBlock[], mediaUrl: string, siteUrl: string) {
  return blocks.flatMap<PostContentBlock>(({ type, data, visible }) => {
    if (!data || visible === false) return []
    switch (type) {
      case 'heading': {
        const text = data.title?.trim()
        return text ? [{ type, text, level: data.level === 'h3' ? 'h3' : 'h2' }] : []
      }
      case 'paragraph':
      case 'highlight': {
        const text = [data.title, data.text].map(value => value?.trim()).filter(Boolean).join('\n\n')
        return text ? [{ type, text }] : []
      }
      case 'image':
      case 'gallery': {
        const photos = (data.media ?? []).flatMap(({ url, alt, caption }) => {
          const src = resolveLegacyAsset(url, mediaUrl, siteUrl)
          return src ? [{ src, alt, caption }] : []
        })
        return photos.length ? [{ type: 'photos', photos }] : []
      }
      default:
        return []
    }
  })
}

export async function getLegacyNews(apiUrl: string, mediaUrl: string, siteUrl: string) {
  const posts: (Post & { documentId: string })[] = []
  for (let page = 1; ; page++) {
    const response = await $fetch<{ data: LegacyNews[]; meta: { pagination: { pageCount: number } } }>(
      apiUrl.replace(/\/$/, '') + '/api/news-articles',
      {
        timeout: 3500,
        retry: 0,
        cache: 'no-store',
        query: {
          status: 'published',
          populate: 'coverImage',
          sort: 'sortOrder:asc,id:desc',
          'pagination[page]': page,
          'pagination[pageSize]': 100,
        },
      },
    )

    for (const article of response.data) {
      const editor = article.detail?.newsEditor
      const blocks = (editor?.blocks ?? article.blocks ?? []).filter(block => block.visible !== false)
      const image = resolveLegacyAsset(article.coverImage?.url || article.fallbackImageUrl, mediaUrl, siteUrl)
        || '/images/hero-corporate-clean.jpg'
            const content = mapLegacyContent(blocks, mediaUrl, siteUrl)
const author = article.detail?.author
      const legacyId = editor?.legacyId ?? article.legacyId
      posts.push({
        documentId: article.documentId,
        slug: (legacyId ? previousSlugs[legacyId] : undefined) || editor?.slug || article.slug || article.documentId,
        title: article.title,
        readTime: article.readTime || undefined,
        displayOrder: posts.length,
        detailHeading: article.detail?.detailHeading?.trim(),
        author: typeof author === 'string' ? author : author?.name,
        blocks: content,
        category: article.category || 'ข่าวประชาสัมพันธ์',
        excerpt: article.excerpt ?? '',
        body: article.detail?.fullContent?.filter(Boolean).join('\n\n') || article.content || '',
        image,
        publishedAt: newsDate(article.dateText, article.publishedAt),
      })
    }

    if (page >= response.meta.pagination.pageCount) return posts
  }
}
