import { z } from 'zod'

export const PostStatusSchema = z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED'])
export type PostStatus = z.infer<typeof PostStatusSchema>

export const PostCategorySchema = z.enum([
  'ANNOUNCEMENT',
  'GENERAL',
  'QUESTION',
  'DISCUSSION',
  'TUTORIAL',
])
export type PostCategory = z.infer<typeof PostCategorySchema>

export const PostAuthorSchema = z.object({
  id: z.string().uuid(),
  username: z.string(),
  displayName: z.string().optional(),
  avatar: z.string().url().optional(),
})

export type PostAuthor = z.infer<typeof PostAuthorSchema>

export const PostSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(200),
  content: z.string(),
  excerpt: z.string().max(500).optional(),
  coverImage: z.string().url().optional(),
  status: PostStatusSchema,
  category: PostCategorySchema,
  tags: z.array(z.string()).default([]),
  author: PostAuthorSchema,
  viewCount: z.number().int().nonnegative().default(0),
  likeCount: z.number().int().nonnegative().default(0),
  commentCount: z.number().int().nonnegative().default(0),
  isPinned: z.boolean().default(false),
  publishedAt: z.string().datetime().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
})

export type Post = z.infer<typeof PostSchema>

export const CreatePostInputSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  excerpt: z.string().max(500).optional(),
  coverImage: z.string().url().optional(),
  status: PostStatusSchema.default('DRAFT'),
  category: PostCategorySchema,
  tags: z.array(z.string()).default([]),
})

export type CreatePostInput = z.infer<typeof CreatePostInputSchema>

export const UpdatePostInputSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(200).optional(),
  content: z.string().min(1).optional(),
  excerpt: z.string().max(500).optional(),
  coverImage: z.string().url().optional(),
  status: PostStatusSchema.optional(),
  category: PostCategorySchema.optional(),
  tags: z.array(z.string()).optional(),
  isPinned: z.boolean().optional(),
})

export type UpdatePostInput = z.infer<typeof UpdatePostInputSchema>

export const PostListFilterSchema = z.object({
  status: PostStatusSchema.optional(),
  category: PostCategorySchema.optional(),
  authorId: z.string().uuid().optional(),
  tags: z.array(z.string()).optional(),
  search: z.string().optional(),
  isPinned: z.boolean().optional(),
  sortBy: z.enum(['createdAt', 'updatedAt', 'publishedAt', 'viewCount', 'likeCount']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  page: z.number().int().positive().default(1),
  limit: z.number().int().positive().max(100).default(20),
})

export type PostListFilter = z.infer<typeof PostListFilterSchema>

export const PostListResponseSchema = z.object({
  posts: z.array(PostSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
  hasMore: z.boolean(),
})

export type PostListResponse = z.infer<typeof PostListResponseSchema>

export const postGraphQLSchema = `
  enum PostStatus {
    DRAFT
    PUBLISHED
    ARCHIVED
  }

  enum PostCategory {
    ANNOUNCEMENT
    GENERAL
    QUESTION
    DISCUSSION
    TUTORIAL
  }

  type PostAuthor {
    id: ID!
    username: String!
    displayName: String
    avatar: String
  }

  type Post {
    id: ID!
    title: String!
    content: String!
    excerpt: String
    coverImage: String
    status: PostStatus!
    category: PostCategory!
    tags: [String!]!
    author: PostAuthor!
    viewCount: Int!
    likeCount: Int!
    commentCount: Int!
    isPinned: Boolean!
    publishedAt: String
    createdAt: String!
    updatedAt: String!
  }

  input CreatePostInput {
    title: String!
    content: String!
    excerpt: String
    coverImage: String
    status: PostStatus = DRAFT
    category: PostCategory!
    tags: [String!] = []
  }

  input UpdatePostInput {
    id: ID!
    title: String
    content: String
    excerpt: String
    coverImage: String
    status: PostStatus
    category: PostCategory
    tags: [String!]
    isPinned: Boolean
  }

  input PostListFilter {
    status: PostStatus
    category: PostCategory
    authorId: ID
    tags: [String!]
    search: String
    isPinned: Boolean
    sortBy: String = "createdAt"
    sortOrder: String = "desc"
    page: Int = 1
    limit: Int = 20
  }

  type PostListResponse {
    posts: [Post!]!
    total: Int!
    page: Int!
    limit: Int!
    hasMore: Boolean!
  }

  type Query {
    post(id: ID!): Post
    posts(filter: PostListFilter): PostListResponse!
  }

  type Mutation {
    createPost(input: CreatePostInput!): Post!
    updatePost(input: UpdatePostInput!): Post!
    deletePost(id: ID!): Boolean!
    publishPost(id: ID!): Post!
    archivePost(id: ID!): Post!
    pinPost(id: ID!): Post!
    unpinPost(id: ID!): Post!
  }
`
