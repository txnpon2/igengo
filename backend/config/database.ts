export default ({ env }) => {
  const connectionString = env('DATABASE_URL')
  const useSsl = env.bool('DATABASE_SSL', false)

  return {
    connection: {
      client: 'postgres',
      connection: {
        ...(connectionString
          ? { connectionString }
          : {
              host: env('DATABASE_HOST', 'postgres'),
              port: env.int('DATABASE_PORT', 5432),
              database: env('DATABASE_NAME', 'igenco'),
              user: env('DATABASE_USERNAME', 'igenco'),
              password: env('DATABASE_PASSWORD'),
            }),
        ssl: useSsl ? { rejectUnauthorized: env.bool('DATABASE_SSL_REJECT_UNAUTHORIZED', false) } : false,
      },
    },
  }
}
