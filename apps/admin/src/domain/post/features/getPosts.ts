import { graphqlFetch } from '@/shared/api/fetch'
import type { Post, PostListFilter, PostListResponse } from '@community/schema'

export const getPosts = async (filter?: PostListFilter): Promise<PostListResponse> => {
  const query = `
    query GetPosts($filter: PostListFilter) {
      posts(filter: $filter) {
        posts {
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
        total
        page
        limit
        hasMore
      }
    }
  `

  const response = await graphqlFetch<{ posts: PostListResponse }>(
    query,
    { filter },
  )

  return response.posts
}

export const getPost = async (id: string): Promise<Post> => {
  const query = `
    query GetPost($id: ID!) {
      post(id: $id) {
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

  const response = await graphqlFetch<{ post: Post }>(query, { id })
  return response.post
}
