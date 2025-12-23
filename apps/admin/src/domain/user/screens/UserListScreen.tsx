import { useLoaderData, Link } from 'react-router'
import type { UserListResponse } from '@community/schema'
import { Button } from '@/components/ui/button'

export function UserListScreen() {
  const data = useLoaderData() as UserListResponse

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">사용자 관리</h1>
          <p className="text-muted-foreground">
            전체 {data.total}명의 사용자
          </p>
        </div>
        <Button asChild>
          <Link to="/users/new">사용자 추가</Link>
        </Button>
      </div>

      <div className="rounded-lg border">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr className="text-left">
                <th className="p-4 font-medium">사용자</th>
                <th className="p-4 font-medium">이메일</th>
                <th className="p-4 font-medium">역할</th>
                <th className="p-4 font-medium">상태</th>
                <th className="p-4 font-medium">가입일</th>
                <th className="p-4 font-medium">작업</th>
              </tr>
            </thead>
            <tbody>
              {data.users.map((user) => (
                <tr key={user.id} className="border-b last:border-0">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {user.avatar && (
                        <img
                          src={user.avatar}
                          alt={user.username}
                          className="size-8 rounded-full"
                        />
                      )}
                      <div>
                        <div className="font-medium">{user.displayName || user.username}</div>
                        <div className="text-muted-foreground text-sm">@{user.username}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm">{user.email}</td>
                  <td className="p-4">
                    <span className="rounded-full bg-primary/10 px-2 py-1 text-xs font-medium">
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        user.status === 'ACTIVE'
                          ? 'bg-green-100 text-green-700'
                          : user.status === 'INACTIVE'
                            ? 'bg-gray-100 text-gray-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 text-sm">
                    {new Date(user.createdAt).toLocaleDateString('ko-KR')}
                  </td>
                  <td className="p-4">
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/users/${user.id}`}>상세</Link>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {data.hasMore && (
        <div className="flex justify-center">
          <Button variant="outline">더 보기</Button>
        </div>
      )}
    </div>
  )
}
