import { z } from 'zod'
import { UserSchema } from './user.schema'

export const LoginInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export type LoginInput = z.infer<typeof LoginInputSchema>

export const RegisterInputSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(50),
  password: z.string().min(8),
  displayName: z.string().min(1).max(100).optional(),
})

export type RegisterInput = z.infer<typeof RegisterInputSchema>

export const AuthTokenSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string(),
  expiresIn: z.number().int().positive(),
  tokenType: z.string().default('Bearer'),
})

export type AuthToken = z.infer<typeof AuthTokenSchema>

export const AuthResponseSchema = z.object({
  user: UserSchema,
  tokens: AuthTokenSchema,
})

export type AuthResponse = z.infer<typeof AuthResponseSchema>

export const RefreshTokenInputSchema = z.object({
  refreshToken: z.string(),
})

export type RefreshTokenInput = z.infer<typeof RefreshTokenInputSchema>

export const ChangePasswordInputSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8),
})

export type ChangePasswordInput = z.infer<typeof ChangePasswordInputSchema>

export const ResetPasswordInputSchema = z.object({
  email: z.string().email(),
})

export type ResetPasswordInput = z.infer<typeof ResetPasswordInputSchema>

export const ResetPasswordConfirmInputSchema = z.object({
  token: z.string(),
  newPassword: z.string().min(8),
})

export type ResetPasswordConfirmInput = z.infer<typeof ResetPasswordConfirmInputSchema>

export const authGraphQLSchema = `
  input LoginInput {
    email: String!
    password: String!
  }

  input RegisterInput {
    email: String!
    username: String!
    password: String!
    displayName: String
  }

  type AuthToken {
    accessToken: String!
    refreshToken: String!
    expiresIn: Int!
    tokenType: String!
  }

  type AuthResponse {
    user: User!
    tokens: AuthToken!
  }

  input RefreshTokenInput {
    refreshToken: String!
  }

  input ChangePasswordInput {
    currentPassword: String!
    newPassword: String!
  }

  input ResetPasswordInput {
    email: String!
  }

  input ResetPasswordConfirmInput {
    token: String!
    newPassword: String!
  }

  type Query {
    me: User
  }

  type Mutation {
    login(input: LoginInput!): AuthResponse!
    register(input: RegisterInput!): AuthResponse!
    logout: Boolean!
    refreshToken(input: RefreshTokenInput!): AuthToken!
    changePassword(input: ChangePasswordInput!): Boolean!
    resetPassword(input: ResetPasswordInput!): Boolean!
    resetPasswordConfirm(input: ResetPasswordConfirmInput!): Boolean!
  }
`
