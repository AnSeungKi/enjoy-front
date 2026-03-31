# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Enjoy Travel — a travel planning web app where users create trips with day-by-day itineraries plotted on Google Maps. Includes a separate admin area for user/trip management.

## Commands

```bash
npm run dev          # 개발 서버 (localhost:3000)
npm run build        # 프로덕션 빌드
npm run lint         # ESLint
npm run start        # 프로덕션 서버
docker-compose --profile dev up  # Docker 개발 환경
```

Package manager is **pnpm** (v9.15.0, declared in packageManager field).

## Environment Variables

- `NEXT_PUBLIC_API_URL` — Backend API base URL (default: `http://localhost:8080`)
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` — Google Maps API key

## Architecture

### Route Groups

Two route groups under `src/app/`:
- `(user)/` — 사용자 사이트: home (map + trip list), `/explore`, `/trips`, `/trips/new`, `/trips/[id]`, `/trips/[id]/edit`
- `(admin)/admin/` — 관리자 사이트: dashboard, `/admin/users`, `/admin/trips`

Each group has its own layout. User layout: Header + content + Footer. Admin layout: collapsible Sidebar + Topbar + content (client component with Zustand UI state).

### State Management (Zustand)

Three stores in `src/stores/`:
- **useAuthStore** — token, user info, role (`'user'|'admin'`). Persisted to localStorage (`'auth-storage'`).
- **useTripStore** — search/filter state, hovered/selected trip IDs. Not persisted.
- **useUIStore** — sidebar open/close state.

### API Layer

`src/lib/api.ts` exports `apiFetch<T>()` — a thin wrapper around native `fetch` that prepends `NEXT_PUBLIC_API_URL` and sets JSON headers. Currently most pages use mock data from `src/lib/mock-trips.ts`.

### Google Maps Integration

Three-layer component pattern in `src/components/map/`:
1. **GoogleMapsProvider** — loads the Maps JS API via `useJsApiLoader`
2. **MapWrapper** — client boundary that composes provider + map
3. **WorldMap** — renders `GoogleMap` with `MarkerF`/`InfoWindowF`, reads hover/select state from `useTripStore`

Map defaults: center on Korea (35.9078, 127.7669), zoom 3. Custom styling (muted colors). Place picking uses `PlaceMapPicker` component.

### Component Organization

- `src/components/ui/` — shared primitives (Button, Input, Badge, Card, Modal, ScrollReveal) with barrel export via `index.ts`
- `src/components/trip/` — trip-specific: TripCard, TripListSidebar, TripPopupCard, PlaceFormModal, DayScheduleEditor
- `src/components/map/` — Google Maps components (see above)
- `src/components/admin/` — Sidebar, Topbar
- `src/components/user/` — Header, Footer

### Types

`src/types/` defines the domain model:
- **Trip** / **TripSummary** — full trip with days/places vs. lightweight listing version
- **TripDay** / **TripPlace** — day itinerary and individual places with coordinates
- **PlaceCategory** — `'accommodation'|'restaurant'|'attraction'|'transport'|'shopping'|'activity'|'other'`
- **PaginatedResponse<T>**, **ApiError** — API response wrappers

### Styling

Tailwind CSS v4 with `@theme` block in `globals.css` defining:
- Brand colors (`--color-brand-50` to `--color-brand-700`, blue palette)
- Accent colors (`--color-accent-400/500/600`, purple palette)
- Custom utility classes: `.glass` (glassmorphism), `.text-gradient`, `.glow`, `.skeleton`, `.hover-lift`, `.gradient-{city}` (country-specific gradients)

Font: Pretendard (Korean variable font, loaded from `src/assets/`).

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

### Build

`next.config.ts` uses `output: 'standalone'` for Docker deployment.
