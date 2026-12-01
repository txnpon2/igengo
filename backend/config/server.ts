export default ({ env }) => {
  const publicUrl = env('PUBLIC_URL', env('RENDER_EXTERNAL_URL', ''))

  return {
    host: env('HOST', '0.0.0.0'),
    port: env.int('PORT', 1337),
    ...(publicUrl ? { url: publicUrl } : {}),
    proxy: env.bool('PROXY', false),
    app: { keys: env.array('APP_KEYS') },
  }
}
