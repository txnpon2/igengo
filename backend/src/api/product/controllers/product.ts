import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::product.product', ({ strapi }) => ({
  async published(ctx) {
    const documents = await strapi.documents('api::product.product').findMany({
      status: 'published',
      sort: ['sortOrder:asc', 'id:asc'],
    })
    ctx.body = { data: await this.sanitizeOutput(documents, ctx) }
  },
}))
