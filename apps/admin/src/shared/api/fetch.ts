import { config } from '../config'

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public response?: unknown,
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

export interface FetchOptions extends RequestInit {
  timeout?: number
  skipAuth?: boolean
}

const getAuthToken = (): string | null => {
  return localStorage.getItem(config.auth.tokenKey)
}

const isTokenExpired = (): boolean => {
  const expiry = localStorage.getItem(config.auth.tokenExpiryKey)
  if (!expiry) return true
  return Date.now() >= parseInt(expiry, 10)
}

export const refreshAuthToken = async (): Promise<string> => {
  const refreshToken = localStorage.getItem(config.auth.refreshTokenKey)
  if (!refreshToken) {
    throw new ApiError('No refresh token available', 401)
  }

  const response = await fetch(`${config.api.baseUrl}${config.api.graphqlEndpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query: `
        mutation RefreshToken($input: RefreshTokenInput!) {
          refreshToken(input: $input) {
            accessToken
            refreshToken
            expiresIn
          }
        }
      `,
      variables: {
        input: { refreshToken },
      },
    }),
  })

  if (!response.ok) {
    throw new ApiError('Failed to refresh token', response.status)
  }

  const data = await response.json()

  if (data.errors) {
    throw new ApiError(data.errors[0]?.message || 'Failed to refresh token', 401)
  }

  const { accessToken, refreshToken: newRefreshToken, expiresIn } = data.data.refreshToken

  localStorage.setItem(config.auth.tokenKey, accessToken)
  localStorage.setItem(config.auth.refreshTokenKey, newRefreshToken)
  localStorage.setItem(config.auth.tokenExpiryKey, (Date.now() + expiresIn * 1000).toString())

  return accessToken
}

export const apiFetch = async <T = unknown>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T> => {
  const {
    timeout = config.api.timeout,
    skipAuth = false,
    headers = {},
    ...fetchOptions
  } = options

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), timeout)

  try {
    let token = skipAuth ? null : getAuthToken()

    if (!skipAuth && token && isTokenExpired()) {
      token = await refreshAuthToken()
    }

    const url = endpoint.startsWith('http')
      ? endpoint
      : `${config.api.baseUrl}${endpoint}`

    const response = await fetch(url, {
      ...fetchOptions,
      headers: {
        'Content-Type': 'application/json',
        ...(token && !skipAuth ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      signal: controller.signal,
    })

    clearTimeout(timeoutId)

    if (!response.ok) {
      if (response.status === 401 && !skipAuth) {
        localStorage.removeItem(config.auth.tokenKey)
        localStorage.removeItem(config.auth.refreshTokenKey)
        localStorage.removeItem(config.auth.tokenExpiryKey)
        window.location.href = '/auth/login'
        throw new ApiError('Unauthorized', 401)
      }

      const errorData = await response.json().catch(() => ({}))
      throw new ApiError(
        errorData.message || `Request failed with status ${response.status}`,
        response.status,
        errorData,
      )
    }

    const data = await response.json()
    return data as T
  } catch (error) {
    clearTimeout(timeoutId)

    if (error instanceof ApiError) {
      throw error
    }

    if ((error as Error).name === 'AbortError') {
      throw new ApiError('Request timeout')
    }

    throw new ApiError(
      error instanceof Error ? error.message : 'An unknown error occurred',
    )
  }
}

export interface GraphQLResponse<T> {
  data?: T
  errors?: Array<{
    message: string
    locations?: Array<{ line: number; column: number }>
    path?: string[]
  }>
}

export const graphqlFetch = async <T = unknown>(
  query: string,
  variables?: Record<string, unknown>,
  options: FetchOptions = {},
): Promise<T> => {
  const response = await apiFetch<GraphQLResponse<T>>(
    config.api.graphqlEndpoint,
    {
      ...options,
      method: 'POST',
      body: JSON.stringify({ query, variables }),
    },
  )

  if (response.errors && response.errors.length > 0) {
    throw new ApiError(response.errors[0].message, undefined, response.errors)
  }

  if (!response.data) {
    throw new ApiError('No data returned from GraphQL query')
  }

  return response.data
}
