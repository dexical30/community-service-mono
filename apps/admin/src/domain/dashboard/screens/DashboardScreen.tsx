import { useLoaderData } from 'react-router'

interface DashboardStats {
  totalUsers: number
  totalPosts: number
  activePosts: number
  newUsersThisMonth: number
}

export function DashboardScreen() {
  const stats = useLoaderData() as DashboardStats

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">대시보드</h1>
        <p className="text-muted-foreground">
          커뮤니티 현황을 한눈에 확인하세요
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border p-6">
          <div className="text-sm font-medium text-muted-foreground">
            전체 사용자
          </div>
          <div className="mt-2 text-3xl font-bold">
            {stats.totalUsers.toLocaleString()}
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <div className="text-sm font-medium text-muted-foreground">
            이번 달 신규 사용자
          </div>
          <div className="mt-2 text-3xl font-bold">
            {stats.newUsersThisMonth.toLocaleString()}
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <div className="text-sm font-medium text-muted-foreground">
            전체 게시글
          </div>
          <div className="mt-2 text-3xl font-bold">
            {stats.totalPosts.toLocaleString()}
          </div>
        </div>

        <div className="rounded-lg border p-6">
          <div className="text-sm font-medium text-muted-foreground">
            활성 게시글
          </div>
          <div className="mt-2 text-3xl font-bold">
            {stats.activePosts.toLocaleString()}
          </div>
        </div>
      </div>

      <div className="rounded-lg border p-6">
        <h2 className="text-xl font-semibold">최근 활동</h2>
        <p className="text-muted-foreground mt-2">
          최근 활동 내역이 여기에 표시됩니다.
        </p>
      </div>
    </div>
  )
}
