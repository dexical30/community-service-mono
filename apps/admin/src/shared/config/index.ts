const getEnv = (key: string, defaultValue?: string): string => {
  const value = import.meta.env[key]
  if (value === undefined && defaultValue === undefined) {
    throw new Error(`Environment variable ${key} is not defined`)
  }
  return value ?? defaultValue!
}

export const config = {
  api: {
    baseUrl: getEnv('VITE_API_BASE_URL', 'http://localhost:4000'),
    graphqlEndpoint: getEnv('VITE_GRAPHQL_ENDPOINT', '/graphql'),
    timeout: parseInt(getEnv('VITE_API_TIMEOUT', '30000'), 10),
  },
  auth: {
    tokenKey: 'auth_token',
    refreshTokenKey: 'refresh_token',
    tokenExpiryKey: 'token_expiry',
  },
  app: {
    name: getEnv('VITE_APP_NAME', 'Community Admin'),
    version: getEnv('VITE_APP_VERSION', '1.0.0'),
    env: getEnv('MODE', 'development'),
  },
} as const
