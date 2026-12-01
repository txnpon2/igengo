import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::case-study.case-study', ({ strapi }) => ({
  async published(ctx) {
    const documents = await strapi.documents('api::case-study.case-study').findMany({
      status: 'published',
      sort: 'id:asc',
    })
    ctx.body = { data: await this.sanitizeOutput(documents, ctx) }
  },
}))
