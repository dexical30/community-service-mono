# 기술스택

## 코어 라이브러리

- **React 19**: UI 라이브러리
- **TypeScript 5.9**: 타입 시스템
- **Vite 7**: 빌드 도구 및 개발 서버

## UI 및 스타일링

- **shadcn/ui (radix-maia)**: UI 컴포넌트 라이브러리
- **Tailwind CSS 4**: 유틸리티 기반 CSS 프레임워크
- **Lucide React**: 아이콘 라이브러리
- **class-variance-authority**: 컴포넌트 variant 관리
- **tailwind-merge**: Tailwind 클래스 병합 유틸리티

## 라우팅

- **React Router 7**: 라우팅 라이브러리
- **Data Router 방식 사용 필수**: `createBrowserRouter`를 사용하여 loader, action 기반 데이터 페칭 구현

# 코드 구조 설명

이 프로젝트는 shadcn/ui 기반 관리자 페이지이며,
도메인 중심 아키텍처(Domain-driven + Feature-based)를 따릅니다.

src 구조는 다음 원칙을 가집니다.

1. components/

- 프로젝트 전역에서 재사용 가능한 UI 레이어입니다.
- shadcn/ui 기반의 순수 UI 컴포넌트만 위치합니다.
- 비즈니스 로직, 도메인 의존성은 절대 포함하지 않습니다.
- 예: Button, Table, Dialog 등

2. domain/

- 비즈니스 도메인 단위로 코드를 분리합니다.
- auth, user, post 와 같은 실제 도메인을 기준으로 구성됩니다.

각 도메인은 동일한 내부 구조를 가집니다:

domain/{domain}/
├─ features/
│ - 해당 도메인의 "기능(Use Case)"을 정의합니다.
│ - 서버 통신, 비즈니스 규칙, 상태 변경 로직이 위치합니다.
│ - React 컴포넌트나 훅은 포함하지 않습니다.
│ - shared/api/fetch.ts 를 통해서만 네트워크 요청을 합니다.
│
├─ screens/
│ - 페이지 단위 화면 컴포넌트입니다.
│ - 라우터와 1:1로 매핑되는 최상위 UI입니다.
│ - features를 조합하여 화면을 구성합니다.
│
│ └─ components/
│ - 해당 도메인의 screen에서만 사용하는 UI 컴포넌트입니다.
│ - 다른 도메인에서는 재사용하지 않습니다.
│ - shadcn/ui 컴포넌트는 자유롭게 사용 가능합니다.

3. router/

- 페이지 라우팅을 정의하는 계층입니다.
- 어떤 screen이 어떤 경로에 매핑되는지를 정의합니다.
- 권한(Role) 기반 접근 제어는 이 계층에서 처리합니다.
- screens는 자신의 권한을 알지 못합니다.

**React Router Data Router 규칙:**

- `createBrowserRouter`를 사용하여 라우터를 구성합니다.
- 데이터 페칭은 `loader` 함수를 통해 처리합니다.
- 데이터 변경은 `action` 함수를 통해 처리합니다.
- 컴포넌트에서 직접 데이터를 fetch하지 않고, `useLoaderData`, `useActionData` 훅을 사용합니다.
- loader와 action은 domain/features의 함수를 호출하여 비즈니스 로직을 실행합니다.

4. shared/

- 전 도메인에서 공통으로 사용하는 인프라 계층입니다.

shared/config/

- 환경 변수의 단일 진입점입니다.
- 모든 환경 변수는 config/index.ts를 통해서만 접근합니다.

shared/api/fetch.ts

- 공통 fetch 함수입니다.
- 인증 토큰 처리, 에러 인터셉터, 401 처리 등을 담당합니다.
- 도메인에서는 직접 fetch를 사용하지 않습니다.

📌 아키텍처 규칙 요약

**의존성 규칙:**

- UI → Screen → Feature → API 방향 단방향 의존성
- domain 간 직접 import 금지 (shared를 통해서만 공유)
- 비즈니스 로직은 features에만 존재
- UI 컴포넌트는 상태를 최소화

**데이터 페칭 규칙:**

- 컴포넌트에서 직접 fetch 금지
- React Router의 loader/action 사용 필수
- loader/action → domain/features → shared/api/fetch 순서로 호출
- 컴포넌트는 useLoaderData, useActionData로만 데이터 접근

**컴포넌트 규칙:**

- shadcn/ui 컴포넌트는 components/ 에서만 관리
- domain별 UI는 domain/{name}/screens/components/ 에 위치
- 재사용 가능한 순수 UI만 components/로 추출

이 구조를 유지하면서 코드를 작성해주세요.

# 개발 순서

1. task/ 폴더에 날짜별(YYYY-MM-DD.md) 작업 파일을 작성합니다.
2. 각 작업 파일은 다음 구조를 따릅니다:

- 목표: 해당 날짜의 개발 목표
- 작업 목록: 수행할 작업들의 상세 내용
- 참고사항: 기술 스택, 주의사항 등
- 완료 체크리스트: 세분화된 체크 항목

3. **체크리스트 작성 규칙:**

- 각 작업을 완료 가능한 작은 단위로 세분화합니다.
- 매 작업 완료 시마다 즉시 체크리스트를 업데이트합니다 (- [x])
- 체크리스트는 카테고리별로 그룹화합니다.
- 진행 상황을 명확하게 추적할 수 있도록 구체적으로 작성합니다.

**IMPORTANT: 꼭 매 작업마다 체크리스트를 즉시 업데이트해야합니다**
