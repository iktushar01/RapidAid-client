# RapidAid Client — Completed Flow

This document describes what is **implemented and working** in `RapidAid-client` as of the current frontend milestone.

---

## 1. System Overview

RapidAid Client is a **Next.js 15 App Router** application that provides:

- Public marketing landing page
- Cookie-based authentication (login, register, Google OAuth)
- Protected dashboard for emergency request management
- Ranked donor matching UI with one-click respond flow
- Role-aware routing and middleware guards

**Dev URL:** `http://localhost:3000`  
**API base:** `NEXT_PUBLIC_API_BASE_URL` → `http://localhost:5000/api/v1`

---

## 2. Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 15 (App Router) |
| UI | React 19, Tailwind CSS 4, shadcn/ui |
| Data fetching | TanStack Query v5 |
| HTTP | Axios (`withCredentials: true`) |
| Forms | React Hook Form + Zod |
| Toasts | Sonner |
| Icons | Lucide React |
| Theming | next-themes (light/dark) |

---

## 3. Project Structure

```
src/
├── app/
│   ├── (commonLayout)/          # Public pages + Navbar + Footer
│   │   ├── layout.tsx
│   │   └── page.tsx             # Landing page
│   ├── (authRouteGroup)/        # Login, register, verify-email, etc.
│   ├── (dashboardLayout)/       # Sidebar shell for authenticated app
│   │   ├── requests/
│   │   │   ├── page.tsx         # Request feed + filters
│   │   │   ├── create/page.tsx  # Create emergency request
│   │   │   ├── [id]/page.tsx    # Request details
│   │   │   ├── [id]/match/page.tsx  # Ranked donor matches ★
│   │   │   └── components/
│   │   ├── dashboard/
│   │   └── admin/
│   ├── google/callback/         # OAuth code exchange
│   └── api/auth/oauth/complete/ # Set auth cookies after OAuth
│
├── features/
│   ├── requests/                # Request CRUD + list hooks
│   │   ├── api.ts
│   │   ├── hooks.ts
│   │   ├── types.ts
│   │   └── utils.ts
│   └── matching/                # Donor match + respond ★
│       ├── api.ts
│       ├── hooks.ts
│       ├── types.ts
│       └── utils.ts
│
├── components/
│   ├── landing/                 # Hero, Features, HowItWorks, Stats, CTA
│   ├── matching/                # MatchHeader, DonorCard, DonorList ★
│   ├── modules/                 # Auth forms, Navbar, Sidebar, etc.
│   └── ui/                      # shadcn primitives
│
├── lib/
│   ├── axios.ts                 # apiClient + apiGet/apiPost/apiPatch
│   ├── authUtils.ts             # Role mapping, protected routes
│   ├── middlewareAuth.ts        # JWT verify in Edge proxy
│   └── middlewareRefresh.ts     # Token refresh in proxy
│
├── proxy.ts                     # Route protection (exported as middleware)
└── actions/                     # Server actions (login, register, etc.)
```

---

## 4. Authentication Flow (Completed)

```mermaid
sequenceDiagram
    participant User
    participant Next as Next.js Client
    participant Proxy as middleware/proxy.ts
    participant API as /api/v1/auth

    User->>Next: Login or Google OAuth
    Next->>API: POST /auth/login or OAuth chain
    API-->>Next: accessToken + refreshToken cookies
    Next->>Next: Set user cookie (JSON snapshot)
    User->>Next: Navigate to /requests
    Next->>Proxy: Request with cookies
    Proxy->>Proxy: Verify JWT + normalizeAppRole()
    Proxy-->>Next: Allow or redirect to /login
```

### Cookies used

| Cookie | Purpose |
|--------|---------|
| `accessToken` | JWT for API auth (httpOnly) |
| `refreshToken` | Token rotation (httpOnly) |
| `better-auth.session_token` | Better Auth session |
| `user` | Client-readable profile snapshot |

### Backend → frontend role mapping

Backend Prisma roles are normalized in `lib/authUtils.ts`:

| Backend role | Frontend route role |
|--------------|---------------------|
| `USER`, `DONOR`, `CLIENT` | `CLIENT` (client routes) |
| `ADMIN`, `SUPER_ADMIN` | `ADMIN` (admin routes) |

Default post-login redirect:

- `USER` / `DONOR` → `/requests`
- `ADMIN` → `/admin/dashboard`

### OAuth flow

1. `GET /api/v1/auth/login/google` → Google consent
2. Backend redirects to `/google/callback?code=...`
3. Client exchanges code via `/api/v1/auth/oauth/code`
4. `POST /api/auth/oauth/complete` sets cookies
5. Redirect to `/requests` (or saved `redirect` param)

---

## 5. Route Protection (Completed)

**File:** `src/proxy.ts` (wired via `src/middleware.ts`)

| Route pattern | Owner | Auth required |
|---------------|-------|---------------|
| `/`, `/login`, `/register` | Public / auth | No |
| `/requests/*`, `/dashboard/*` | CLIENT | Yes |
| `/admin/*` | ADMIN | Yes |
| `/profile`, `/change-password` | COMMON | Yes |

Proxy rules:

1. Logged-in users on auth pages → redirect to role dashboard
2. Protected routes without valid token → `/login?redirect=...`
3. Unverified email / forced password change → enforced redirects
4. Role mismatch → redirect to correct dashboard
5. Expiring access token → silent refresh via `/auth/refresh-token`

---

## 6. Landing Page (Completed)

**Route:** `/`  
**Layout:** `(commonLayout)` — conditional Navbar + Footer

| Section | Component | Highlights |
|---------|-----------|------------|
| Hero | `landing/Hero.tsx` | Emergency gradient, heartbeat animation, CTAs |
| Features | `landing/Features.tsx` | 6 capability cards |
| How It Works | `landing/HowItWorks.tsx` | 5-step timeline |
| Stats | `landing/Stats.tsx` | Demo trust metrics |
| CTA | `landing/CTA.tsx` | Final conversion block |

CTAs link to `/login?redirect=/requests/create` and `/register`.

---

## 7. Module 1 — Requests (Completed)

**Feature path:** `src/features/requests/`  
**Pages:** `/requests`, `/requests/create`, `/requests/[id]`

### Pages & components

| Route | File | Description |
|-------|------|-------------|
| `/requests` | `requests/page.tsx` | Active request feed with filters |
| `/requests/create` | `requests/create/page.tsx` | Create BLOOD / ACCIDENT / HELP request |
| `/requests/[id]` | `requests/[id]/page.tsx` | Full request details + responses |

**Components** (`requests/components/`):

- `RequestCard.tsx` — feed card with type, urgency, location
- `RequestFilters.tsx` — filter by type, urgency, location
- `CreateRequestForm.tsx` — validated create form
- `RequestDetailsView.tsx` — detail layout + link to match page
- `ResponsesList.tsx` — donor response status list

### API integration

| Action | Hook | Endpoint |
|--------|------|----------|
| List requests | `useRequests(filters)` | `GET /requests` |
| Get one | `useRequest(id)` | `GET /requests/:id` |
| Create | `useCreateRequest()` | `POST /requests` |
| Respond (legacy inline) | `useCreateResponse()` | `POST /responses` |

### Create request flow

```mermaid
flowchart TD
    A[User opens /requests/create] --> B[Fill type, urgency, location, description]
    B --> C{type = BLOOD?}
    C -->|Yes| D[Select bloodGroupNeeded]
    C -->|No| E[Skip blood group]
    D --> F[POST /requests]
    E --> F
    F --> G[Toast success → redirect to /requests]
```

---

## 8. Module 2 — Donor Matching UI (Completed) ★

**Feature path:** `src/features/matching/`  
**Components:** `src/components/matching/`  
**Route:** `/requests/[id]/match`

### User flow

```mermaid
sequenceDiagram
    participant User
    participant Details as /requests/:id
    participant Match as /requests/:id/match
    participant API

    User->>Details: Open request details
    User->>Details: Click "View Best Donors"
    Details->>Match: Navigate
    Match->>API: GET /requests/:id
    Match->>API: GET /requests/:id/match
    API-->>Match: Ranked donor list
    User->>Match: Click "Respond to Request"
    Match->>API: POST /responses
    API-->>Match: 201 Created
    Match-->>User: Success toast
```

### Match page sections

| Section | Component | Content |
|---------|-----------|---------|
| Header | `MatchHeader.tsx` | Type, urgency badge, location, total match count |
| Donor list | `DonorList.tsx` | Sorted cards, loading/empty/error states |
| Donor card | `DonorCard.tsx` | Name, blood group, availability, score, distance, compatibility badge |

### Business logic (`features/matching/utils.ts`)

- Filter donors with `score > 0`
- Sort descending by score
- Top donor gets **Best Match** badge
- Blood compatibility: Perfect / Compatible / Can Assist
- Score tiers: high (top), medium (≥75% of top), low
- Respond button enabled only for current donor's card
- Disabled after user already responded (`409` from backend)
- Fallback CTA if donor can respond but is not in ranked list

### API integration

| Action | Hook | Endpoint |
|--------|------|----------|
| Fetch matches | `useMatchedDonors(id)` | `GET /requests/:id/match` |
| Fetch request context | `useMatchRequest(id)` | `GET /requests/:id` |
| Respond | `useRespondToRequest(id)` | `POST /responses` |

**Respond payload:**

```json
{
  "requestId": "uuid",
  "note": "I can help immediately"
}
```

### UI states

| State | Behavior |
|-------|----------|
| Loading | Skeleton donor cards |
| Empty | "No matching donors found yet" |
| Error | Alert box + retry button |
| Success respond | Sonner toast: "Response sent — help is on the way!" |

### Design tokens

- Red accents → urgency / primary CTA
- Green → available donor, high match score
- Amber → medium match score, Best Match highlight
- Glass-style cards with hover lift

---

## 9. Dashboard Shell (Completed)

**Layout:** `(dashboardLayout)/layout.tsx` → `Sidebar1`

Sidebar links (`clientSidebar.ts`):

- **Requests** → `/requests` (default home for clients)
- **Dashboard** → `/dashboard`
- **Settings** → `/dashboard/settings`

Admin sidebar (`adminSidebar.ts`) → `/admin/dashboard`, settings, etc.

---

## 10. API Client Layer (Completed)

**File:** `src/lib/axios.ts`

```typescript
apiClient = axios.create({
  baseURL: NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
});
```

Helpers: `apiGet<T>`, `apiPost<T>`, `apiPatch<T>` — unwrap `ApiResponse<T>` shape from backend.

---

## 11. Polling Architecture (REST-only, No Socket.IO)

**File:** `src/lib/polling.ts`

| Constant | Interval | Used by |
|----------|----------|---------|
| `REQUESTS_LIST` | 30s | `useRequests()` |
| `REQUEST_DETAIL` | 15s | `useRequest()`, `useMatchRequest()` |
| `MATCHES` | 15s | `useMatchedDonors()` |
| `NOTIFICATIONS` | 30s | `useNotifications()` |
| `MESSAGES` | 8s | `useMessages()` |

All hooks use TanStack Query `refetchInterval` with `refetchIntervalInBackground: false`.

### Last updated + manual refresh

**Component:** `components/shared/LastUpdatedBar.tsx`

Used on:
- `/requests` — feed refresh
- `/requests/[id]` — detail refresh
- `/requests/[id]/match` — match list refresh

Shows timestamp from `dataUpdatedAt` plus a **Refresh** button.

### Notifications feature (polling-ready)

**Path:** `src/features/notifications/`

- `useNotifications()` — polls `GET /notifications` every 30s
- `useMarkNotificationRead()` — `PATCH /notifications/:id/read`
- UI page not built yet; hooks ready for bell/dropdown

### Messages feature (polling-ready)

**Path:** `src/features/messages/`

- `useMessages(requestId)` — polls `GET /messages/:requestId` every 8s
- `useSendMessage()` — `POST /messages` + query invalidation
- Chat UI not built yet; hooks ready for request chat panel

---

## 12. End-to-End Frontend Flow (Completed)

```mermaid
flowchart TD
    A[Landing /] --> B{Authenticated?}
    B -->|No| C[/login or /register]
    B -->|Yes| D[/requests feed]
    C --> D
    D --> E[Create request /requests/create]
    D --> F[View details /requests/:id]
    F --> G[View matches /requests/:id/match]
    G --> H{Donor role?}
    H -->|Yes| I[Respond to Request]
    I --> J[POST /responses]
    J --> K[Toast + invalidate queries]
```

---

## 13. Route Quick Reference

### Public

```
/                          Landing page
/login                     Email login
/register                  Sign up
/forgot-password           Password reset request
/reset-password            Set new password
/verify-email              Email verification
/google/callback           OAuth completion
```

### Protected (CLIENT / USER / DONOR)

```
/requests                  Request feed
/requests/create           New emergency request
/requests/:id              Request details
/requests/:id/match        Ranked donor matches ★
/dashboard                 Client dashboard
/dashboard/settings        Theme settings
/profile                   User profile
```

### Protected (ADMIN)

```
/admin/dashboard           Admin home
/admin/dashboard/settings  Admin settings
/admin/admin-management    Admin management
```

---

## 14. Success Criteria — Status

| Criteria | Status |
|----------|--------|
| Landing page (hero, features, CTA) | ✅ Done |
| Cookie auth + OAuth | ✅ Done |
| Role-aware middleware proxy | ✅ Done |
| Backend role mapping (`USER` → `CLIENT`) | ✅ Done |
| Request feed + filters | ✅ Done |
| Create emergency request | ✅ Done |
| Request details page | ✅ Done |
| Ranked donor match page | ✅ Done |
| Donor cards with score + distance | ✅ Done |
| Respond to request from match UI | ✅ Done |
| Loading / empty / error states | ✅ Done |
| Mobile-responsive layouts | ✅ Done |
| Conditional Navbar (auth state) | ✅ Done |
| REST polling (requests, matches) | ✅ Done |
| Last updated + manual refresh UI | ✅ Done |
| Notification/message polling hooks | ✅ Done |
| Socket.IO fully removed | ✅ Done |

---

## 15. Not Yet Implemented (Frontend)

| Feature | Notes |
|---------|-------|
| Notifications UI | Hooks poll every 30s; bell/dropdown page not built |
| Request chat UI | Hooks poll every 8s; chat panel not built |
| Admin analytics charts | Backend analytics ready; admin dashboard modules incomplete |
| AI analyze on create | Backend `POST /ai/analyze-request`; no client integration |
| Donor profile fields | `bloodGroup`, `location`, `isAvailable` edit UI limited |
| Map view for matches | Distance shown as text only |

### Architecture note

- **No Socket.IO** on frontend or backend — all updates via REST + TanStack Query polling
- `next build` may fail on **pre-existing** missing admin modules — unrelated to requests/matching

---

## 16. Local Development

```bash
# Install dependencies
pnpm install

# Create .env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:5000/api/v1
ACCESS_TOKEN_SECRET=<same as server JWT secret for proxy verify>

# Start dev server
pnpm run dev
```

Ensure `RapidAid-server` is running on port `5000` with migrations applied.

### Quick test path

1. Open `http://localhost:3000` — landing page
2. Login or Google OAuth
3. Go to `/requests` — see feed
4. Create a request at `/requests/create`
5. Open `/requests/:id` → **View Best Donors**
6. On `/requests/:id/match` — verify ranked list + respond (as DONOR)

---

## 17. Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Yes | Backend API root (`/api/v1`) |
| `ACCESS_TOKEN_SECRET` | Yes (proxy) | JWT verification in Edge middleware |

Optional: match server `.env` values for `JWT_ACCESS_SECRET` / `ACCESS_TOKEN_SECRET`.

---

## 18. Related Documentation

- Backend flow: `../RapidAid-server/COMPLETED_FLOW.md`
- API contracts for matching: `GET /requests/:id/match`, `POST /responses`
- Prisma roles: `USER`, `DONOR`, `ADMIN` (mapped on client to route roles)
