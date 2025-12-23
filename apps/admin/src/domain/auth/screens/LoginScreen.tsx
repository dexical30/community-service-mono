import { Form, useActionData, useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function LoginScreen() {
  const actionData = useActionData() as { error?: string } | undefined
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-md space-y-6 rounded-lg border p-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">로그인</h1>
          <p className="text-muted-foreground">
            관리자 계정으로 로그인하세요
          </p>
        </div>

        <Form method="post" className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">이메일</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="admin@example.com"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">비밀번호</Label>
            <Input
              id="password"
              name="password"
              type="password"
              required
            />
          </div>

          {actionData?.error && (
            <div className="text-destructive text-sm">
              {actionData.error}
            </div>
          )}

          <Button type="submit" className="w-full">
            로그인
          </Button>
        </Form>
      </div>
    </div>
  )
}
