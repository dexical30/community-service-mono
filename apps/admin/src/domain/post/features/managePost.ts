import { graphqlFetch } from '@/shared/api/fetch'
import type { Post, CreatePostInput, UpdatePostInput } from '@community/schema'

export const createPost = async (input: CreatePostInput): Promise<Post> => {
  const query = `
    mutation CreatePost($input: CreatePostInput!) {
      createPost(input: $input) {
        id
        title
        content
        excerpt
        coverImage
        status
        category
        tags
        author {
          id
          username
          displayName
          avatar
        }
        viewCount
        likeCount
        commentCount
        isPinned
        publishedAt
        createdAt
        updatedAt
      }
    }
  `

  const response = await graphqlFetch<{ createPost: Post }>(query, { input })
  return response.createPost
}

export const updatePost = async (input: UpdatePostInput): Promise<Post> => {
  const query = `
    mutation UpdatePost($input: UpdatePostInput!) {
      updatePost(input: $input) {
        id
        title
        content
        excerpt
        coverImage
        status
        category
        tags
        author {
          id
          username
          displayName
          avatar
        }
        viewCount
        likeCount
        commentCount
        isPinned
        publishedAt
        createdAt
        updatedAt
      }
    }
  `

  const response = await graphqlFetch<{ updatePost: Post }>(query, { input })
  return response.updatePost
}

export const deletePost = async (id: string): Promise<boolean> => {
  const query = `
    mutation DeletePost($id: ID!) {
      deletePost(id: $id)
    }
  `

  const response = await graphqlFetch<{ deletePost: boolean }>(query, { id })
  return response.deletePost
}

export const publishPost = async (id: string): Promise<Post> => {
  const query = `
    mutation PublishPost($id: ID!) {
      publishPost(id: $id) {
        id
        title
        content
        excerpt
        coverImage
        status
        category
        tags
        author {
          id
          username
          displayName
          avatar
        }
        viewCount
        likeCount
        commentCount
        isPinned
        publishedAt
        createdAt
        updatedAt
      }
    }
  `

  const response = await graphqlFetch<{ publishPost: Post }>(query, { id })
  return response.publishPost
}

export const archivePost = async (id: string): Promise<Post> => {
  const query = `
    mutation ArchivePost($id: ID!) {
      archivePost(id: $id) {
        id
        status
      }
    }
  `

  const response = await graphqlFetch<{ archivePost: Post }>(query, { id })
  return response.archivePost
}

export const pinPost = async (id: string): Promise<Post> => {
  const query = `
    mutation PinPost($id: ID!) {
      pinPost(id: $id) {
        id
        isPinned
      }
    }
  `

  const response = await graphqlFetch<{ pinPost: Post }>(query, { id })
  return response.pinPost
}

export const unpinPost = async (id: string): Promise<Post> => {
  const query = `
    mutation UnpinPost($id: ID!) {
      unpinPost(id: $id) {
        id
        isPinned
      }
    }
  `

  const response = await graphqlFetch<{ unpinPost: Post }>(query, { id })
  return response.unpinPost
}
