import { z } from 'zod'

export const UserRoleSchema = z.enum(['ADMIN', 'USER', 'MODERATOR'])
export type UserRole = z.infer<typeof UserRoleSchema>

export const UserStatusSchema = z.enum(['ACTIVE', 'INACTIVE', 'SUSPENDED'])
export type UserStatus = z.infer<typeof UserStatusSchema>

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  username: z.string().min(3).max(50),
  displayName: z.string().min(1).max(100).optional(),
  avatar: z.string().url().optional(),
  role: UserRoleSchema,
  status: UserStatusSchema,
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
  lastLoginAt: z.string().datetime().optional(),
})

export type User = z.infer<typeof UserSchema>

export const CreateUserInputSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(50),
  displayName: z.string().min(1).max(100).optional(),
  password: z.string().min(8),
  role: UserRoleSchema.default('USER'),
})

export type CreateUserInput = z.infer<typeof CreateUserInputSchema>

export const UpdateUserInputSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email().optional(),
  username: z.string().min(3).max(50).optional(),
  displayName: z.string().min(1).max(100).optional(),
  avatar: z.string().url().optional(),
  role: UserRoleSchema.optional(),
  status: UserStatusSchema.optional(),
})

export type UpdateUserInput = z.infer<typeof UpdateUserInputSchema>

export const UserListFilterSchema = z.object({
  role: UserRoleSchema.optional(),
  status: UserStatusSchema.optional(),
  search: z.string().optional(),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
})

export type UserListFilter = z.infer<typeof UserListFilterSchema>

export const UserListResponseSchema = z.object({
  users: z.array(UserSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
  hasMore: z.boolean(),
})

export type UserListResponse = z.infer<typeof UserListResponseSchema>

export const userGraphQLSchema = `
  enum UserRole {
    ADMIN
    USER
    MODERATOR
  }

  enum UserStatus {
    ACTIVE
    INACTIVE
    SUSPENDED
  }

  type User {
    id: ID!
    email: String!
    username: String!
    displayName: String
    avatar: String
    role: UserRole!
    status: UserStatus!
    createdAt: String!
    updatedAt: String!
    lastLoginAt: String
  }

  input CreateUserInput {
    email: String!
    username: String!
    displayName: String
    password: String!
    role: UserRole = USER
  }

  input UpdateUserInput {
    id: ID!
    email: String
    username: String
    displayName: String
    avatar: String
    role: UserRole
    status: UserStatus
  }

  input UserListFilter {
    role: UserRole
    status: UserStatus
    search: String
    page: Int = 1
    limit: Int = 20
  }

  type UserListResponse {
    users: [User!]!
    total: Int!
    page: Int!
    limit: Int!
    hasMore: Boolean!
  }

  type Query {
    user(id: ID!): User
    users(filter: UserListFilter): UserListResponse!
    currentUser: User
  }

  type Mutation {
    createUser(input: CreateUserInput!): User!
    updateUser(input: UpdateUserInput!): User!
    deleteUser(id: ID!): Boolean!
    updateUserStatus(id: ID!, status: UserStatus!): User!
  }
`
