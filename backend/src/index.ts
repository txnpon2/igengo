import type { Core } from '@strapi/strapi'
import seed from './seed.json'

export default {
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    const store = strapi.store({ type: 'core', name: 'igenco' })
    const key = 'initial-content-v1'
    if (await store.get({ key })) return

    for (const [uid, rows] of [
      ['api::product.product', seed.products],
      ['api::post.post', seed.posts],
      ['api::case-study.case-study', seed.cases],
    ] as const) {
      const documents = strapi.documents(uid)
      for (const row of rows) {
        const identity = 'slug' in row ? { slug: row.slug } : { title: row.title }
        if (await documents.findFirst({ filters: identity })) continue
        await documents.create({ data: row, status: 'published' })
      }
    }
    await store.set({ key, value: true })
  },
}
