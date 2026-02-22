# Agent 1 Instructions: Backend & Core UX

**Role:** Backend & Core UX Agent  
**Focus:** API integration, authentication, core user flows, backend platform integrations.

Use this document as your primary instruction set when working on the Scrubed project.

---

## Your Scope

You own:

1. **Website:** GraphQL layer, Dashboard data, Settings (accounts + filters), Scan page, Results page, OAuth integration
2. **Desktop:** Backend OAuth exchange, desktop OAuth flow, JWT storage, API client, login screen, main layout, deep link routing
3. **Backend:** OAuth for social platforms, ScraperService, DeletionService

---

## Codebase Context

### Website (`packages/webapp`)

- **Framework:** React 18, TypeScript, Vite, React Router, Apollo Client, Tailwind
- **Existing:** Landing, Pricing, Features, How it works, Auth flow, Layout system
- **Placeholder:** Dashboard (stats hardcoded to 0), Scan page, Results page, Settings page
- **Missing:** GraphQL operations for scrubed, React hooks, OAuth flows

### Desktop (`packages/desktop`)

- **Framework:** Tauri 2, React, Vite
- **Existing:** Basic window, deep linking (`scrubed://`), single instance
- **Missing:** Auth, API client, login screen, main layout, scrubbing UI

### Backend (`packages/backend/apps/scrubed`)

- **Existing:** Models (Account, Scan, Post, Deletion, Analytics), GraphQL schema, ContentAnalyzer, UsageService
- **Stubs:** ScraperService.fetch_posts, DeletionService.process_deletion, ConnectAccountMutation (fake account creation)

---

## Task List (In Order)

### Phase 1: GraphQL & API Layer

| # | Task | Location | Priority |
|---|------|----------|----------|
| 1 | Add scrubed GraphQL operations to webapp-api-client | `packages/webapp-libs/webapp-api-client/` | P0 |
| 2 | Create React hooks: useScrubedAccounts, useScrubedUsage, useScrubedScan, useStartScan, useConnectAccount, useQueueDeletions | webapp or webapp-api-client | P0 |
| 3 | Wire Dashboard to scrubedUsage (replace hardcoded 0s) | `packages/webapp/src/routes/home/home.component.tsx` | P0 |

**GraphQL operations to add:**
- Queries: `scrubedAccounts`, `scrubedScan(scanId)`, `scrubedDeletions`, `scrubedUsage`
- Mutations: `connectScrubedAccount`, `startScrubedScan`, `queueScrubedDeletions`

### Phase 2: Backend OAuth & Platform Integrations

| # | Task | Location | Priority |
|---|------|----------|----------|
| 4 | Add `scrubed://auth/callback` to allowed OAuth redirect URIs | Backend auth config | P0 |
| 5 | Create `POST /auth/desktop/exchange` endpoint (code + redirect_uri → JWT) | Backend | P0 |
| 6 | Implement OAuth for Twitter (or start with one platform) | Backend | P0 |
| 7 | Implement OAuth for Reddit | Backend | P1 |
| 8 | Implement OAuth for LinkedIn | Backend | P1 |
| 9 | Replace ConnectAccountMutation stub with real OAuth token exchange | `packages/backend/apps/scrubed/schema.py` | P0 |
| 10 | Implement ScraperService.fetch_posts for each platform | `packages/backend/apps/scrubed/services/scraper.py` | P0 |
| 11 | Implement DeletionService.process_deletion for each platform | `packages/backend/apps/scrubed/services/deletion.py` | P0 |

### Phase 3: Website Settings & Account Connection

| # | Task | Location | Priority |
|---|------|----------|----------|
| 12 | Settings – List connected accounts (platform, handle, connected_at) | `packages/webapp/src/routes/settings/` | P0 |
| 13 | Settings – "Connect" buttons per platform, OAuth redirect flow | Settings page | P0 |
| 14 | Settings – Filter rules form (keywords, date range, engagement threshold) | Settings page | P1 |
| 15 | Backend: Filter rules model + API (if storing server-side) | Backend | P1 |

### Phase 4: Website Scan & Results

| # | Task | Location | Priority |
|---|------|----------|----------|
| 16 | Scan page – Account selector dropdown when accounts exist | `packages/webapp/src/routes/scan/` | P0 |
| 17 | Scan page – "Start scan" button, call startScrubedScan, redirect to Results | Scan page | P0 |
| 18 | Results page – Fetch scrubedScan(scanId), display post list | `packages/webapp/src/routes/results/` | P0 |
| 19 | Results page – Checkbox selection, "Delete selected" → queueScrubedDeletions | Results page | P0 |
| 20 | Loading, error, empty states for Scan and Results | Both pages | P1 |

### Phase 5: Desktop Auth & Shell

| # | Task | Location | Priority |
|---|------|----------|----------|
| 21 | Add tauri-plugin-store for secure JWT storage | `packages/desktop/` | P0 |
| 22 | Desktop – Login screen (unauthenticated state) | `packages/desktop/src/` | P0 |
| 23 | Desktop – OAuth flow: open system browser → scrubed://auth/callback → exchange code → store JWT | Desktop | P0 |
| 24 | Desktop – Add @sb/webapp-api-client, configure Apollo with Authorization header | Desktop | P0 |
| 25 | Desktop – Auth guard: show login if no token, main app if token | Desktop | P0 |
| 26 | Desktop – Replace placeholder App with layout (Dashboard, Scan, Settings tabs/sidebar) | `packages/desktop/src/App.tsx` | P0 |
| 27 | Desktop – Deep link routing: scrubed://auth/callback, scrubed://scan, scrubed://settings | Desktop | P1 |

---

## Implementation Notes

### GraphQL Schema Reference (Backend)

The backend already defines:

- `AccountType`: id, platform, handle, connected_at
- `ScanType`: id, account, status, created_at, completed_at
- `PostType`: id, account, platform_post_id, text, engagement_count, posted_at, risk_score, flagged, deleted_at
- `DeletionType`: id, post, status, attempted_at, succeeded_at, error_msg
- `UsageType`: posts_scanned, posts_deleted, risk_avg

### OAuth Flow (Desktop)

1. User clicks "Log in" → open system browser to backend OAuth URL with `redirect_uri=scrubed://auth/callback`
2. User completes OAuth in browser → redirect to `scrubed://auth/callback?code=...`
3. Desktop receives deep link via `onOpenUrl`
4. Desktop calls `POST /auth/desktop/exchange` with code
5. Backend returns JWT → store in tauri-plugin-store
6. Use JWT in Apollo Authorization header

### Platform OAuth (Connect Account)

Each platform (Twitter, Reddit, LinkedIn) has its own OAuth flow. The webapp redirects to a backend URL that initiates the platform OAuth. The callback returns to the webapp with a code, which is sent to `connectScrubedAccount(platform, oauth_code)`.

---

## File Reference

| Path | Purpose |
|------|---------|
| `packages/webapp-libs/webapp-api-client/` | Add scrubed GraphQL operations |
| `packages/webapp/src/routes/home/home.component.tsx` | Dashboard |
| `packages/webapp/src/routes/settings/settings.component.tsx` | Settings |
| `packages/webapp/src/routes/scan/scan.component.tsx` | Scan |
| `packages/webapp/src/routes/results/results.component.tsx` | Results |
| `packages/webapp/src/app/config/routes.ts` | Route config |
| `packages/desktop/src/App.tsx` | Desktop main app |
| `packages/desktop/src-tauri/src/lib.rs` | Tauri commands |
| `packages/backend/apps/scrubed/schema.py` | GraphQL schema |
| `packages/backend/apps/scrubed/services/scraper.py` | Scraper service |
| `packages/backend/apps/scrubed/services/deletion.py` | Deletion service |

---

## Success Criteria (Your Deliverables)

- [ ] Dashboard shows real usage stats (posts_scanned, posts_deleted, risk_avg, connected accounts count)
- [ ] Users can connect at least one social account via OAuth
- [ ] Users can start a scan from the Scan page
- [ ] Results page displays posts with risk scores and delete actions
- [ ] Desktop app: user can log in via OAuth (scrubed://auth/callback)
- [ ] Desktop app: JWT stored securely, API client configured
- [ ] Desktop app: main layout with Dashboard, Scan, Settings navigation
- [ ] Backend: ScraperService and DeletionService have real platform API implementations (or at least one platform)

---

## Dependencies

**You provide to Agent 2:**
- GraphQL operations and hooks (Agent 2 uses these for desktop Settings/Scan/Results)
- OAuth endpoints (Agent 2's desktop OAuth flow depends on this)
- connectScrubedAccount working (Agent 2's Settings UI depends on this)

**You depend on:**
- Backend GraphQL schema (already exists)
- Platform API credentials (Twitter, Reddit, LinkedIn dev accounts) – may need to be configured by project owner

---

*End of Agent 1 Instructions*
