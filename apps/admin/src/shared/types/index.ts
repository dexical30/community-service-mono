export interface PaginationParams {
  page: number
  limit: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export interface SortParams {
  sortBy: string
  sortOrder: 'asc' | 'desc'
}

export type LoaderResult<T> = {
  data: T
  error?: never
} | {
  data?: never
  error: Error
}
