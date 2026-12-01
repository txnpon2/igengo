export default {
  routes: [{
    method: 'GET',
    path: '/posts',
    handler: 'post.published',
    config: { auth: false },
  }],
}
