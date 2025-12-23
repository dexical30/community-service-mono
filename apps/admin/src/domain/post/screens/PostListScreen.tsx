import { useLoaderData, Link } from 'react-router'
import type { PostListResponse } from '@community/schema'
import { Button } from '@/components/ui/button'

export function PostListScreen() {
  const data = useLoaderData() as PostListResponse

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">게시글 관리</h1>
          <p className="text-muted-foreground">
            전체 {data.total}개의 게시글
          </p>
        </div>
        <Button asChild>
          <Link to="/posts/new">게시글 작성</Link>
        </Button>
      </div>

      <div className="space-y-4">
        {data.posts.map((post) => (
          <div key={post.id} className="rounded-lg border p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-semibold">
                    <Link to={`/posts/${post.id}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>
                  {post.isPinned && (
                    <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                      고정
                    </span>
                  )}
                </div>

                {post.excerpt && (
                  <p className="text-muted-foreground">{post.excerpt}</p>
                )}

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="rounded-full bg-muted px-2 py-1 text-xs">
                    {post.category}
                  </span>
                  <span className={`rounded-full px-2 py-1 text-xs ${
                    post.status === 'PUBLISHED'
                      ? 'bg-green-100 text-green-700'
                      : post.status === 'DRAFT'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-700'
                  }`}>
                    {post.status}
                  </span>
                  <span>작성자: {post.author.displayName || post.author.username}</span>
                  <span>조회 {post.viewCount}</span>
                  <span>좋아요 {post.likeCount}</span>
                  <span>댓글 {post.commentCount}</span>
                </div>

                {post.tags.length > 0 && (
                  <div className="flex gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-primary text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="text-xs text-muted-foreground">
                  {post.publishedAt
                    ? `게시일: ${new Date(post.publishedAt).toLocaleDateString('ko-KR')}`
                    : `작성일: ${new Date(post.createdAt).toLocaleDateString('ko-KR')}`}
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/posts/${post.id}/edit`}>편집</Link>
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {data.hasMore && (
        <div className="flex justify-center">
          <Button variant="outline">더 보기</Button>
        </div>
      )}
    </div>
  )
}
