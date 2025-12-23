# Community Monorepo 프로젝트 구조

Turborepo + pnpm workspace 기반의 모노레포 프로젝트입니다.

## 📁 전체 구조

```
community-mono/
├── apps/
│   └── admin/                    # 관리자 대시보드 애플리케이션
└── packages/
    └── schema/                   # 공유 GraphQL 스키마 및 타입 정의
```

## 📦 Packages

### @community/schema

공유 GraphQL 스키마 및 Zod 타입 정의 패키지

**스키마:**
- `user.schema.ts` - 사용자 관련 타입 및 GraphQL 스키마
- `auth.schema.ts` - 인증 관련 타입 및 GraphQL 스키마
- `post.schema.ts` - 게시글 관련 타입 및 GraphQL 스키마

**주요 타입:**

**User Domain:**
- `User` - 사용자 엔티티
- `UserRole`: ADMIN | USER | MODERATOR
- `UserStatus`: ACTIVE | INACTIVE | SUSPENDED
- `CreateUserInput`, `UpdateUserInput` - 사용자 생성/수정 입력
- `UserListFilter`, `UserListResponse` - 사용자 목록 조회

**Auth Domain:**
- `LoginInput`, `RegisterInput` - 로그인/회원가입 입력
- `AuthResponse` - 인증 응답 (user + tokens)
- `AuthToken` - JWT 토큰 정보
- `ChangePasswordInput`, `ResetPasswordInput` - 비밀번호 관련

**Post Domain:**
- `Post` - 게시글 엔티티
- `PostStatus`: DRAFT | PUBLISHED | ARCHIVED
- `PostCategory`: ANNOUNCEMENT | GENERAL | QUESTION | DISCUSSION | TUTORIAL
- `CreatePostInput`, `UpdatePostInput` - 게시글 생성/수정 입력
- `PostListFilter`, `PostListResponse` - 게시글 목록 조회

## 🎨 Apps

### apps/admin

shadcn/ui 기반 관리자 대시보드

**기술 스택:**
- React 19 + TypeScript 5.9
- Vite 7
- React Router 7 (Data Router)
- Tailwind CSS 4
- shadcn/ui (Base UI)
- Zod (스키마 검증)

**아키텍처: Domain-driven + Feature-based**

```
apps/admin/src/
├── components/              # 전역 재사용 UI 컴포넌트
│   └── ui/                 # shadcn/ui 컴포넌트
│
├── domain/                 # 도메인별 비즈니스 로직
│   ├── auth/              # 인증 도메인
│   │   ├── features/      # 비즈니스 로직 (login, logout, getCurrentUser)
│   │   └── screens/       # 화면 컴포넌트 (LoginScreen)
│   │
│   ├── dashboard/         # 대시보드 도메인
│   │   └── screens/       # DashboardScreen
│   │
│   ├── user/             # 사용자 관리 도메인
│   │   ├── features/     # getUsers, createUser, updateUser, deleteUser
│   │   └── screens/      # UserListScreen
│   │
│   └── post/             # 게시글 관리 도메인
│       ├── features/     # getPosts, createPost, updatePost, deletePost, publishPost
│       └── screens/      # PostListScreen
│
├── router/               # 라우팅 설정
│   └── index.ts         # React Router Data Router 설정 (loader, action)
│
└── shared/              # 공유 인프라 레이어
    ├── api/            # API 통신
    │   └── fetch.ts    # GraphQL fetch, 인증 토큰 관리, 에러 핸들링
    ├── config/         # 환경 변수 관리
    │   └── index.ts    # 단일 진입점 (API URL, 토큰 키 등)
    └── types/          # 공유 타입
        └── index.ts    # PaginationParams, LoaderResult 등
```

## 🏗️ 아키텍처 규칙

### 의존성 흐름
```
UI Components (screens)
  ↓
Features (비즈니스 로직)
  ↓
Shared API (fetch)
  ↓
GraphQL Server
```

### 핵심 원칙

1. **단방향 의존성**: UI → Screen → Feature → API
2. **도메인 격리**: domain 간 직접 import 금지 (shared를 통해서만 공유)
3. **비즈니스 로직 분리**: features에만 존재, React 컴포넌트/훅 포함 안 함
4. **Data Router 패턴**: React Router의 loader/action을 통한 데이터 페칭
5. **타입 안전성**: @community/schema를 통한 타입 공유

### 데이터 페칭 규칙

```typescript
// ❌ 컴포넌트에서 직접 fetch
function UserList() {
  const [users, setUsers] = useState([])
  useEffect(() => {
    fetch('/api/users').then(...)
  }, [])
}

// ✅ loader를 통한 데이터 페칭
export const userListLoader = async () => {
  return await getUsers() // feature 함수 호출
}

function UserList() {
  const users = useLoaderData() // loader 데이터 사용
}
```

## 🛣️ 라우터 구조

현재 설정된 라우트:

- `/auth/login` - 로그인 화면
- `/` - 대시보드
- `/users` - 사용자 목록
- `/posts` - 게시글 목록

각 라우트는 loader를 통해 데이터를 미리 로드하며, 인증이 필요한 라우트는 `requireAuth` 가드를 거칩니다.

## 🔧 개발 명령어

```bash
# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build

# 린트 실행
pnpm lint

# 스토리북 실행
pnpm storybook
```

## 📝 환경 변수

`.env` 파일에 다음 변수를 설정하세요:

```env
# API 설정
VITE_API_BASE_URL=http://localhost:4000
VITE_GRAPHQL_ENDPOINT=/graphql
VITE_API_TIMEOUT=30000

# 앱 설정
VITE_APP_NAME=Community Admin
VITE_APP_VERSION=1.0.0
```

## 🎯 다음 구현 예정

- [ ] 사용자 상세/편집 화면
- [ ] 게시글 상세/편집 화면
- [ ] 대시보드 실제 데이터 연동
- [ ] 권한별 라우트 접근 제어
- [ ] 페이지네이션 컴포넌트
- [ ] 검색/필터 기능
- [ ] 에러 바운더리
- [ ] 로딩 상태 관리

## 🔗 관련 문서

- [CLAUDE.md](apps/admin/CLAUDE.md) - 코드 작성 가이드라인
- [Turborepo 문서](https://turbo.build/repo/docs)
- [React Router 7 문서](https://reactrouter.com)
