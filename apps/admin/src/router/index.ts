import { createBrowserRouter, redirect } from 'react-router'
import type { LoaderFunctionArgs, ActionFunctionArgs } from 'react-router'

import { LoginScreen } from '@/domain/auth/screens/LoginScreen'
import { DashboardScreen } from '@/domain/dashboard/screens/DashboardScreen'
import { UserListScreen } from '@/domain/user/screens/UserListScreen'
import { PostListScreen } from '@/domain/post/screens/PostListScreen'

import { login, isAuthenticated, getCurrentUser } from '@/domain/auth/features/login'
import { getUsers } from '@/domain/user/features/getUsers'
import { getPosts } from '@/domain/post/features/getPosts'
import type { LoginInput } from '@community/schema'

const requireAuth = async () => {
  if (!isAuthenticated()) {
    throw redirect('/auth/login')
  }
  return null
}

const loginLoader = async () => {
  if (isAuthenticated()) {
    throw redirect('/')
  }
  return null
}

const loginAction = async ({ request }: ActionFunctionArgs) => {
  const formData = await request.formData()
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    await login({ email, password } as LoginInput)
    throw redirect('/')
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : '로그인에 실패했습니다.',
    }
  }
}

const dashboardLoader = async () => {
  await requireAuth()

  return {
    totalUsers: 1234,
    totalPosts: 567,
    activePosts: 234,
    newUsersThisMonth: 89,
  }
}

const userListLoader = async ({ request }: LoaderFunctionArgs) => {
  await requireAuth()

  const url = new URL(request.url)
  const page = parseInt(url.searchParams.get('page') || '1', 10)
  const limit = parseInt(url.searchParams.get('limit') || '20', 10)

  return await getUsers({ page, limit })
}

const postListLoader = async ({ request }: LoaderFunctionArgs) => {
  await requireAuth()

  const url = new URL(request.url)
  const page = parseInt(url.searchParams.get('page') || '1', 10)
  const limit = parseInt(url.searchParams.get('limit') || '20', 10)

  return await getPosts({ page, limit })
}

export const router = createBrowserRouter([
  {
    path: '/auth/login',
    element: <LoginScreen />,
    loader: loginLoader,
    action: loginAction,
  },
  {
    path: '/',
    loader: dashboardLoader,
    element: <DashboardScreen />,
  },
  {
    path: '/users',
    loader: userListLoader,
    element: <UserListScreen />,
  },
  {
    path: '/posts',
    loader: postListLoader,
    element: <PostListScreen />,
  },
])
