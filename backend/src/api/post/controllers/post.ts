import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::post.post', ({ strapi }) => ({
  async published(ctx) {
    const documents = await strapi.documents('api::post.post').findMany({
      status: 'published',
      sort: ['sortOrder:asc', 'id:asc'],
    })
    ctx.body = { data: await this.sanitizeOutput(documents, ctx) }
  },
}))
