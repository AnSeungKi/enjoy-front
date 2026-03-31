---
name: frontend-nextjs
description: |
  Next.js 15 App Router 기반 프론트엔드 프로젝트를 생성하고 개발하는 스킬.
  Tailwind CSS v4, TypeScript, Zustand, Docker, 반응형 디자인, 공통 컴포넌트를 포함한 풀 프론트엔드 설정.
  사용자 사이트와 관리자 사이트를 분리된 레이아웃으로 구성.
  프론트엔드 프로젝트 생성, 페이지 추가, 컴포넌트 생성, 레이아웃 구성, Next.js 관련 작업 시 이 스킬을 사용한다.
  "프론트엔드 만들어줘", "페이지 추가해줘", "컴포넌트 만들어줘", "관리자 페이지", "반응형", "Next.js", "Tailwind" 등의 요청에 트리거된다.
---

# Frontend Next.js Skill

Next.js 15 App Router 기반의 프론트엔드 프로젝트를 구축하기 위한 가이드.
사용자(User) 사이트와 관리자(Admin) 사이트를 하나의 Next.js 앱 안에서 분리된 레이아웃으로 운영한다.

## 기술 스택

| 영역 | 기술 | 버전/비고 |
|------|------|-----------|
| 프레임워크 | Next.js | 15 (App Router) |
| 언어 | TypeScript | strict mode |
| 스타일링 | Tailwind CSS | v4 |
| 상태관리 | Zustand | 클라이언트 상태 전용 |
| 컨테이너 | Docker | multi-stage build |
| 패키지매니저 | pnpm | 권장 (npm도 가능) |

## 프로젝트 구조

프로젝트 초기 생성 시 아래 구조를 따른다. 이 구조는 사용자 영역과 관리자 영역을 명확히 분리하면서도 공통 컴포넌트와 로직을 재사용할 수 있도록 설계되었다.

```
src/
├── app/
│   ├── (user)/                    # 사용자 사이트 라우트 그룹
│   │   ├── layout.tsx             # 사용자 레이아웃 (헤더, 푸터)
│   │   ├── page.tsx               # 홈페이지
│   │   ├── about/
│   │   │   └── page.tsx
│   │   └── [...slug]/
│   │       └── page.tsx
│   ├── (admin)/                   # 관리자 사이트 라우트 그룹
│   │   ├── admin/
│   │   │   ├── layout.tsx         # 관리자 레이아웃 (사이드바, 탑바)
│   │   │   ├── page.tsx           # 대시보드
│   │   │   ├── users/
│   │   │   │   └── page.tsx
│   │   │   └── settings/
│   │   │       └── page.tsx
│   ├── layout.tsx                 # 루트 레이아웃 (html, body, 폰트, 메타데이터)
│   ├── globals.css                # Tailwind 임포트 + 글로벌 스타일
│   └── not-found.tsx
├── components/
│   ├── ui/                        # 공통 UI 컴포넌트 (Button, Input, Modal 등)
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── Card.tsx
│   │   ├── Select.tsx
│   │   ├── Table.tsx
│   │   └── index.ts               # barrel export
│   ├── user/                      # 사용자 전용 컴포넌트
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Nav.tsx
│   └── admin/                     # 관리자 전용 컴포넌트
│       ├── Sidebar.tsx
│       ├── Topbar.tsx
│       └── StatCard.tsx
├── stores/                        # Zustand 스토어
│   ├── useAuthStore.ts
│   └── useUIStore.ts
├── hooks/                         # 커스텀 훅
│   └── useMediaQuery.ts
├── lib/                           # 유틸리티, API 클라이언트
│   ├── api.ts
│   ├── utils.ts
│   └── constants.ts
├── types/                         # TypeScript 타입 정의
│   ├── user.ts
│   └── common.ts
└── assets/                        # 정적 자산 (아이콘, 이미지)
```

## 라우트 그룹 설계 원칙

Next.js의 Route Groups `(괄호)`를 활용해 사용자/관리자 영역을 분리한다. URL에는 괄호가 포함되지 않으므로 깔끔한 경로를 유지할 수 있다.

- `(user)` 그룹: `/`, `/about` 등 일반 사용자 페이지. 헤더+푸터 레이아웃 적용.
- `(admin)` 그룹: `/admin`, `/admin/users` 등 관리자 페이지. 사이드바+탑바 레이아웃 적용.

두 그룹은 서로 다른 `layout.tsx`를 가지므로 완전히 독립적인 UI 구조를 갖는다.

## 서버 컴포넌트 & SEO 전략

Next.js 15 App Router에서는 기본이 서버 컴포넌트다. SEO가 중요한 사용자 페이지는 서버 컴포넌트로 유지하고, 상호작용이 필요한 부분만 클라이언트 컴포넌트로 분리한다.

### 서버 vs 클라이언트 판단 기준

| 서버 컴포넌트 (기본) | 클라이언트 컴포넌트 (`'use client'`) |
|---|---|
| 데이터 페칭이 필요한 페이지 | 이벤트 핸들러 (onClick, onChange) |
| SEO가 중요한 콘텐츠 | 브라우저 API 사용 (localStorage 등) |
| 정적 UI | 상태 관리 (useState, Zustand) |
| 메타데이터 생성 | 폼 입력, 모달, 토글 등 인터랙션 |

### 메타데이터 패턴

각 페이지에서 `generateMetadata`를 사용해 동적 메타데이터를 생성한다:

```tsx
// src/app/(user)/about/page.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '소개 | 사이트명',
  description: '사이트 소개 페이지입니다.',
  openGraph: {
    title: '소개 | 사이트명',
    description: '사이트 소개 페이지입니다.',
    type: 'website',
  },
};

export default function AboutPage() {
  return <main>...</main>;
}
```

동적 라우트에서는 `generateMetadata` 함수를 사용:

```tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await fetchData(params.id);
  return {
    title: data.title,
    description: data.description,
  };
}
```

## 공통 UI 컴포넌트 작성 규칙

공통 컴포넌트는 `src/components/ui/`에 위치하며, 아래 원칙을 따른다.

### Button 컴포넌트 예시

재사용 가능하고, variant/size를 지원하며, 접근성과 반응형을 고려한 구조:

```tsx
// src/components/ui/Button.tsx
'use client';

import { type ButtonHTMLAttributes, forwardRef } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800',
  secondary: 'bg-gray-600 text-white hover:bg-gray-700 active:bg-gray-800',
  outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800',
  ghost: 'text-gray-700 hover:bg-gray-100 dark:text-gray-200 dark:hover:bg-gray-800',
  danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading, fullWidth, className = '', children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={`
          inline-flex items-center justify-center rounded-lg font-medium
          transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
          disabled:cursor-not-allowed disabled:opacity-50
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <>
            <svg className="mr-2 h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            로딩중...
          </>
        ) : children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
```

### 공통 컴포넌트 설계 원칙

1. **forwardRef 사용** - 외부에서 ref 접근이 가능하도록
2. **HTML 기본 속성 확장** - `ButtonHTMLAttributes`, `InputHTMLAttributes` 등 상속
3. **variant + size 패턴** - 일관된 스타일 변형 제공
4. **다크모드 대응** - `dark:` prefix로 다크모드 스타일 포함
5. **접근성** - focus ring, aria 속성, 시맨틱 태그 사용
6. **barrel export** - `index.ts`에서 한번에 export

```tsx
// src/components/ui/index.ts
export { default as Button } from './Button';
export { default as Input } from './Input';
export { default as Modal } from './Modal';
export { default as Badge } from './Badge';
export { default as Card } from './Card';
export { default as Select } from './Select';
export { default as Table } from './Table';
```

사용 시:
```tsx
import { Button, Input, Card } from '@/components/ui';
```

## 반응형 디자인

Tailwind CSS의 모바일 퍼스트 접근법을 사용한다. 기본 스타일이 모바일이고 `sm:`, `md:`, `lg:`, `xl:` prefix로 큰 화면 스타일을 추가한다.

### 브레이크포인트 기준

| prefix | 최소 너비 | 대상 |
|--------|----------|------|
| (없음) | 0px | 모바일 |
| `sm:` | 640px | 큰 모바일 / 작은 태블릿 |
| `md:` | 768px | 태블릿 |
| `lg:` | 1024px | 데스크톱 |
| `xl:` | 1280px | 큰 데스크톱 |

### 반응형 레이아웃 패턴

```tsx
{/* 모바일: 1열, 태블릿: 2열, 데스크톱: 3열 그리드 */}
<div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
  <Card>...</Card>
  <Card>...</Card>
  <Card>...</Card>
</div>

{/* 관리자 사이드바: 모바일에서 숨기고 데스크톱에서 표시 */}
<aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
  <Sidebar />
</aside>

{/* 모바일 햄버거 메뉴 버튼 */}
<button className="lg:hidden" onClick={toggleSidebar}>
  <MenuIcon />
</button>
```

### useMediaQuery 훅

클라이언트 컴포넌트에서 반응형 로직이 필요할 때 사용:

```tsx
// src/hooks/useMediaQuery.ts
'use client';

import { useState, useEffect } from 'react';

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, [query]);

  return matches;
}
```

## Zustand 상태관리

Zustand는 클라이언트 상태 전용으로 사용한다. 서버에서 가져온 데이터는 서버 컴포넌트에서 직접 렌더링하고, Zustand는 UI 상태(사이드바 열림/닫힘, 모달, 인증 토큰 등)만 관리한다.

### 스토어 작성 패턴

```tsx
// src/stores/useAuthStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  token: string | null;
  user: { id: string; name: string; role: 'user' | 'admin' } | null;
  setAuth: (token: string, user: AuthState['user']) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
    }),
    { name: 'auth-storage' }
  )
);
```

```tsx
// src/stores/useUIStore.ts
import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>()((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
}));
```

### Zustand + 서버 컴포넌트 함께 쓰기

서버 컴포넌트에서는 Zustand를 직접 사용할 수 없다. 인터랙션이 필요한 부분만 클라이언트 컴포넌트로 분리:

```tsx
// 서버 컴포넌트 (page.tsx)
export default async function DashboardPage() {
  const stats = await fetchStats(); // 서버에서 데이터 가져오기

  return (
    <div>
      <h1>대시보드</h1>
      <StatsDisplay data={stats} />    {/* 서버 컴포넌트 */}
      <SidebarToggle />                {/* 클라이언트 컴포넌트 - Zustand 사용 */}
    </div>
  );
}
```

## 다크모드

Tailwind CSS의 `dark:` variant를 활용한다. `class` 전략을 사용해 사용자가 토글할 수 있도록 한다.

루트 레이아웃에서 다크모드 클래스를 관리:

```tsx
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: '사이트명', template: '%s | 사이트명' },
  description: '사이트 설명',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body className={`${inter.className} bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100`}>
        {children}
      </body>
    </html>
  );
}
```

## Docker 구성

### Dockerfile (multi-stage)

```dockerfile
# Stage 1: 의존성 설치
FROM node:20-alpine AS deps
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# Stage 2: 빌드
FROM node:20-alpine AS builder
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

# Stage 3: 프로덕션 실행
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

### docker-compose.yml

```yaml
services:
  frontend:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://api:8080
    restart: unless-stopped

  # 개발용
  frontend-dev:
    build:
      context: .
      dockerfile: Dockerfile.dev
      target: deps
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    command: pnpm dev
    profiles:
      - dev
```

### Dockerfile.dev

```dockerfile
FROM node:20-alpine AS deps
RUN corepack enable && corepack prepare pnpm@latest --activate
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install
COPY . .
EXPOSE 3000
CMD ["pnpm", "dev"]
```

### .dockerignore

```
node_modules
.next
.git
*.md
.env*.local
```

## next.config.ts 설정

프로덕션 Docker 배포를 위해 `standalone` 출력을 활성화:

```ts
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      // 필요한 외부 이미지 도메인 추가
    ],
  },
};

export default nextConfig;
```

## 성능 최적화 체크리스트

- `next/image` 사용 - 자동 최적화, lazy loading, 반응형 이미지
- `next/font` 사용 - 폰트 최적화, CLS 방지
- 서버 컴포넌트 기본 사용 - JS 번들 크기 감소
- 동적 import (`next/dynamic`) - 무거운 클라이언트 컴포넌트 지연 로딩
- `loading.tsx` - 스트리밍 SSR을 위한 로딩 UI

## 새 페이지 추가 시 체크리스트

1. 해당 영역 라우트 그룹에 디렉토리 생성 (`(user)` or `(admin)/admin`)
2. `page.tsx` 작성 (기본: 서버 컴포넌트)
3. `metadata` 또는 `generateMetadata` 추가
4. 인터랙션 부분만 별도 클라이언트 컴포넌트로 분리
5. 반응형 스타일 적용 (모바일 퍼스트)
6. 다크모드 스타일 포함
7. 필요 시 `loading.tsx`, `error.tsx` 추가

## 새 공통 컴포넌트 추가 시 체크리스트

1. `src/components/ui/` 에 파일 생성
2. `forwardRef` + HTML 속성 확장
3. `variant` / `size` props 제공
4. 다크모드 (`dark:`) 스타일 포함
5. 접근성 (focus ring, aria 속성)
6. `index.ts`에 export 추가

## API 통신 패턴

서버 컴포넌트에서는 직접 fetch, 클라이언트에서는 래퍼 함수 사용:

```tsx
// src/lib/api.ts
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080';

export async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });
  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}
```

## 참고사항

- Tailwind CSS v4는 `@import "tailwindcss"` 방식으로 globals.css에서 임포트
- `@/` 경로 별칭은 `tsconfig.json`에서 설정 (Next.js 15 기본 포함)
- ESLint는 `next lint` 기본 설정 사용
- 환경변수: 클라이언트에서 사용할 변수는 `NEXT_PUBLIC_` prefix 필수
