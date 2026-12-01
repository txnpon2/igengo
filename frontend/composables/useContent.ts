import type { CaseStudy, Post, Product } from '@project-data/content'
import { about, cases, categories, heroSlides, posts, products, servedCompanies, site } from '@project-data/mock'

export const useContent = () => {
  const { strapiUrl } = useRuntimeConfig().public

  async function list<T>(endpoint: string, fallback: T[]): Promise<T[]> {
    const url = strapiUrl ? `${strapiUrl}/api/${endpoint}` : `/api/content/${endpoint}`
    const { data } = await $fetch<{ data: T[] | null }>(url)
    return data ?? fallback
  }

  const getProducts = (): Promise<Product[]> => list('products', products)
  const getCases = (): Promise<CaseStudy[]> => list('case-studies', cases)
  const getPosts = async (): Promise<(Post & { documentId?: string })[]> =>
    [...(await list<Post & { displayDate?: string; documentId?: string }>('posts', posts))]
      .map(post => ({ ...post, publishedAt: post.displayDate ?? post.publishedAt }))
      .sort((a, b) =>
        a.displayOrder !== undefined && b.displayOrder !== undefined
          ? a.displayOrder - b.displayOrder
          : b.publishedAt.localeCompare(a.publishedAt),
      )

  const getProduct = async (slug: string) => (await getProducts()).find((p) => p.slug === slug) ?? null
  const getPost = async (slug: string) => {
    const list = await getPosts()
    return (
      list.find((p) => p.slug === slug) ??
      (slug === 'iso-29110-renewal'
        ? list.find((p) => p.slug === 'genco-iso-iec-29110-certification')
        : null) ??
      null
    )
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('th-TH', { day: 'numeric', month: 'long', year: 'numeric' })

  return { site, categories, about, heroSlides, servedCompanies, getProducts, getProduct, getCases, getPosts, getPost, formatDate }
}
