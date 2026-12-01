export default {
  routes: [{
    method: 'GET',
    path: '/case-studies',
    handler: 'case-study.published',
    config: { auth: false },
  }],
}
