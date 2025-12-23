import { graphqlFetch } from '@/shared/api/fetch'
import { config } from '@/shared/config'
import type { LoginInput, AuthResponse } from '@community/schema'

export const login = async (input: LoginInput): Promise<AuthResponse> => {
  const query = `
    mutation Login($input: LoginInput!) {
      login(input: $input) {
        user {
          id
          email
          username
          displayName
          avatar
          role
          status
          createdAt
          updatedAt
          lastLoginAt
        }
        tokens {
          accessToken
          refreshToken
          expiresIn
          tokenType
        }
      }
    }
  `

  const response = await graphqlFetch<{ login: AuthResponse }>(
    query,
    { input },
    { skipAuth: true },
  )

  const { user, tokens } = response.login

  localStorage.setItem(config.auth.tokenKey, tokens.accessToken)
  localStorage.setItem(config.auth.refreshTokenKey, tokens.refreshToken)
  localStorage.setItem(
    config.auth.tokenExpiryKey,
    (Date.now() + tokens.expiresIn * 1000).toString(),
  )

  return { user, tokens }
}

export const logout = async (): Promise<void> => {
  const query = `
    mutation Logout {
      logout
    }
  `

  try {
    await graphqlFetch(query)
  } finally {
    localStorage.removeItem(config.auth.tokenKey)
    localStorage.removeItem(config.auth.refreshTokenKey)
    localStorage.removeItem(config.auth.tokenExpiryKey)
  }
}

export const getCurrentUser = async () => {
  const query = `
    query Me {
      me {
        id
        email
        username
        displayName
        avatar
        role
        status
        createdAt
        updatedAt
        lastLoginAt
      }
    }
  `

  const response = await graphqlFetch<{ me: AuthResponse['user'] }>(query)
  return response.me
}

export const isAuthenticated = (): boolean => {
  const token = localStorage.getItem(config.auth.tokenKey)
  const expiry = localStorage.getItem(config.auth.tokenExpiryKey)

  if (!token || !expiry) return false

  return Date.now() < parseInt(expiry, 10)
}
