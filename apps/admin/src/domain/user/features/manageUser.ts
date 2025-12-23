import { graphqlFetch } from '@/shared/api/fetch'
import type { User, CreateUserInput, UpdateUserInput, UserStatus } from '@community/schema'

export const createUser = async (input: CreateUserInput): Promise<User> => {
  const query = `
    mutation CreateUser($input: CreateUserInput!) {
      createUser(input: $input) {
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

  const response = await graphqlFetch<{ createUser: User }>(query, { input })
  return response.createUser
}

export const updateUser = async (input: UpdateUserInput): Promise<User> => {
  const query = `
    mutation UpdateUser($input: UpdateUserInput!) {
      updateUser(input: $input) {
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

  const response = await graphqlFetch<{ updateUser: User }>(query, { input })
  return response.updateUser
}

export const deleteUser = async (id: string): Promise<boolean> => {
  const query = `
    mutation DeleteUser($id: ID!) {
      deleteUser(id: $id)
    }
  `

  const response = await graphqlFetch<{ deleteUser: boolean }>(query, { id })
  return response.deleteUser
}

export const updateUserStatus = async (id: string, status: UserStatus): Promise<User> => {
  const query = `
    mutation UpdateUserStatus($id: ID!, $status: UserStatus!) {
      updateUserStatus(id: $id, status: $status) {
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

  const response = await graphqlFetch<{ updateUserStatus: User }>(query, { id, status })
  return response.updateUserStatus
}
