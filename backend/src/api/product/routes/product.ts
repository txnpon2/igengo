export default {
  routes: [{
    method: 'GET',
    path: '/products',
    handler: 'product.published',
    config: { auth: false },
  }],
}
