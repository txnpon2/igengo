export default ({ env }) => {
  const railwayDomain = env('RAILWAY_PUBLIC_DOMAIN', '')
  const publicUrl = env('PUBLIC_URL', env('RENDER_EXTERNAL_URL', railwayDomain ? `https://${railwayDomain}` : ''))

  return {
    host: env('HOST', '0.0.0.0'),
    port: env.int('PORT', 1337),
    ...(publicUrl ? { url: publicUrl } : {}),
    proxy: env.bool('PROXY', Boolean(railwayDomain)),
    app: { keys: env.array('APP_KEYS') },
  }
}
