import { graphqlFetch } from '@/shared/api/fetch'
import type { User, UserListFilter, UserListResponse } from '@community/schema'

export const getUsers = async (filter?: UserListFilter): Promise<UserListResponse> => {
  const query = `
    query GetUsers($filter: UserListFilter) {
      users(filter: $filter) {
        users {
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
        total
        page
        limit
        hasMore
      }
    }
  `

  const response = await graphqlFetch<{ users: UserListResponse }>(
    query,
    { filter },
  )

  return response.users
}

export const getUser = async (id: string): Promise<User> => {
  const query = `
    query GetUser($id: ID!) {
      user(id: $id) {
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

  const response = await graphqlFetch<{ user: User }>(query, { id })
  return response.user
}
