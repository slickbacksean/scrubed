# Scrubed Project Status & Agent Plan

**Last updated:** February 21, 2025

This document provides a comprehensive status review of both projects within the Scrubed SaaS codebase, what remains to be implemented, and a robust plan split between two agents.

---

## Agent Instruction Documents

**Use these as standalone instructions when working with each agent:**

- **[AGENT_1_INSTRUCTIONS.md](./AGENT_1_INSTRUCTIONS.md)** – Backend & Core UX (API, auth, Settings, Scan, Results, platform integrations)
- **[AGENT_2_INSTRUCTIONS.md](./AGENT_2_INSTRUCTIONS.md)** – Marketing & Desktop Features (Download page, sidebar cleanup, desktop scrubbing UI, distribution)

---

## Executive Summary

| Project | Completion | Critical Gaps |
|---------|------------|---------------|
| **1. Website** | ~60% | Dashboard data, Scan/Settings/Results UI, API integration, Download page |
| **2. Desktop App** | ~15% | Auth, scrubbing features, platform integrations, filters UI |

---

# PROJECT 1: Website (Webapp)

## Current State

### ✅ Complete

| Component | Location | Notes |
|-----------|----------|-------|
| **Landing page** | `packages/webapp/src/routes/landing/` | Hero, platforms, features, testimonials, how-it-works, CTAs |
| **Pricing page** | `packages/webapp/src/routes/pricing/` | 3 tiers (Free, Premium $4.99, Pro $9.99) |
| **Features page** | `packages/webapp/src/routes/features/` | Feature showcase |
| **How it works** | `packages/webapp/src/routes/howItWorks/` | 4-step process |
| **Auth flow** | Core routes | Login, signup, password reset, OTP, confirm email |
| **Layout system** | `shared/components/layout/` | Marketing layout, app layout, sidebar, navbar |
| **Routing** | `app/config/routes.ts` | All Scrubed routes defined |
| **Theme** | Theme toggle | Dark/light mode |
| **i18n** | react-intl | Internationalization setup |

### ⚠️ Partial / Placeholder

| Component | Location | Issue |
|-----------|----------|-------|
| **Dashboard (Home)** | `home.component.tsx` | Stats hardcoded to `0`; dashboard items mix Scrubed + boilerplate (Payments, Subscriptions, CRUD, Documents); no real `scrubed_usage` query |
| **Scan page** | `scan.component.tsx` | Placeholder only: "Connect an account to get started"; no account selector, no scan initiation |
| **Results page** | `results.component.tsx` | Placeholder: "Results will appear here once scan is complete"; no post list, no risk display, no delete actions |
| **Settings page** | `settings.component.tsx` | Placeholder: "Connected accounts" and "Filter rules" sections with no UI or actions |
| **Sidebar** | `sidebar.component.tsx` | Still shows boilerplate items (Payments, Subscriptions, Content items, Documents, CRUD); should be Scrubed-focused |

### ❌ Missing

| Item | Description |
|------|-------------|
| **Download page** | No route or page for downloading the desktop app (Windows, macOS, Linux) |
| **GraphQL API client** | No scrubed queries/mutations in `webapp-api-client` |
| **Account connection UI** | OAuth connect buttons for Twitter, Reddit, LinkedIn, etc. |
| **Filter rules UI** | Keywords, date ranges, engagement thresholds |
| **Marketing header CTA** | No "Download" link in marketing header |

---

## Website Implementation Plan

### Phase 1: API Integration & Data Layer (Agent 1)

**Goal:** Connect frontend to backend GraphQL.

1. **Add scrubed GraphQL operations to `webapp-api-client`**
   - `scrubedAccounts` query
   - `scrubedScan(scanId)` query
   - `scrubedDeletions` query
   - `scrubedUsage` query
   - `connectScrubedAccount` mutation
   - `startScrubedScan` mutation
   - `queueScrubedDeletions` mutation

2. **Create React hooks / API layer**
   - `useScrubedAccounts()`
   - `useScrubedUsage()`
   - `useScrubedScan(scanId)`
   - `useStartScan()`, `useConnectAccount()`, `useQueueDeletions()`

3. **Wire Dashboard to real data**
   - Replace hardcoded `0` with `scrubedUsage` (posts_scanned, posts_deleted, risk_avg, connected accounts count)
   - Simplify dashboard items to Scrubed-only: Scan, Settings, Results (if scans exist)

### Phase 2: Settings & Account Connection (Agent 1)

**Goal:** Users can connect social accounts.

1. **Settings page – Connected accounts**
   - List connected accounts (platform, handle, connected_at)
   - "Connect" buttons per platform (Twitter, Reddit, LinkedIn, etc.)
   - OAuth flow: redirect to backend OAuth URL → callback with code → `connectScrubedAccount` mutation
   - Disconnect action (if backend supports)

2. **Settings page – Filter rules**
   - Form for keywords (comma-separated)
   - Date range picker (from/to)
   - Engagement threshold slider
   - Save to backend (requires backend filter rules model/API if not exists)

3. **Backend dependency:** OAuth endpoints for each platform (Twitter, Reddit, LinkedIn). If not implemented, Settings can show "Coming soon" with mock UI.

### Phase 3: Scan & Results (Agent 1)

**Goal:** Users can run scans and review results.

1. **Scan page**
   - If no accounts: prompt to go to Settings (current behavior, improved copy)
   - If accounts exist: dropdown to select account, "Start scan" button
   - Call `startScrubedScan` mutation
   - Redirect to Results page with new scan ID, or poll for completion

2. **Results page**
   - Fetch `scrubedScan(scanId)` with posts
   - Display post list: text preview, risk score, engagement, posted_at
   - Checkbox selection for posts to delete
   - "Delete selected" button → `queueScrubedDeletions` mutation
   - Loading/error states, empty state

### Phase 4: Download Page & Marketing (Agent 2)

**Goal:** Users can download the desktop app.

1. **Download route**
   - Add `download` to `ScrubedRoutesConfig`
   - Create `packages/webapp/src/routes/download/` (download.component.tsx, index.ts)

2. **Download page content**
   - Hero: "Download Scrubed for desktop"
   - Platform selector: Windows, macOS, Linux
   - Download buttons (links to GitHub Releases or S3/CDN when builds exist)
   - System requirements
   - Deep link info: `scrubed://` for auth callback

3. **Marketing header**
   - Add "Download" link to nav (between Features and Pricing or after How it works)

4. **Landing page**
   - Add "Download for desktop" secondary CTA in hero
   - Optional: small "Also available as desktop app" badge

### Phase 5: Cleanup & Polish (Agent 2)

**Goal:** Scrubed-focused experience, remove boilerplate noise.

1. **Sidebar cleanup**
   - Remove or hide: Payments, Subscriptions, Content items, Documents, CRUD (or move to admin-only)
   - Keep: Dashboard, Scan, Settings, Profile, Logout, Privacy, T&C

2. **Dashboard cleanup**
   - Remove boilerplate dashboard items (Payments, Subscriptions, Content items, Documents, CRUD)
   - Keep: Scan, Settings; add "Recent scans" if applicable

3. **Copy & UX**
   - Ensure all placeholder text is replaced with real flows
   - Error handling for failed scans, failed deletions

---

## Website Agent 1 Duties (Backend-Facing & Core UX)

| Task | Priority | Est. |
|------|----------|------|
| GraphQL operations in webapp-api-client | P0 | 1–2 days |
| React hooks for scrubed API | P0 | 1 day |
| Dashboard wired to scrubedUsage | P0 | 0.5 day |
| Settings – Connected accounts UI | P0 | 1–2 days |
| Settings – Filter rules UI | P1 | 1 day |
| Scan page – account selector + start scan | P0 | 1 day |
| Results page – post list + delete actions | P0 | 1–2 days |
| OAuth flow integration (depends on backend) | P0 | 1–2 days |

**Total:** ~8–12 days

---

## Website Agent 2 Duties (Marketing & Download)

| Task | Priority | Est. |
|------|----------|------|
| Download route + page | P0 | 1 day |
| Download page – platform selector, buttons | P0 | 1 day |
| Marketing header – Download link | P1 | 0.5 day |
| Landing page – Download CTA | P1 | 0.5 day |
| Sidebar cleanup (remove boilerplate) | P1 | 0.5 day |
| Dashboard cleanup (Scrubed-only items) | P1 | 0.5 day |
| Copy & error state polish | P2 | 1 day |

**Total:** ~4–5 days

---

# PROJECT 2: Desktop App (Downloadable Program)

## Current State

### ✅ Complete

| Component | Location | Notes |
|-----------|----------|-------|
| **Tauri 2 setup** | `packages/desktop/` | React + Vite + Tauri 2 |
| **Deep linking** | `scrubed://` | Registered via tauri-plugin-deep-link |
| **Single instance** | tauri-plugin-single-instance | Prevents multiple windows |
| **Basic window** | App.tsx | Minimal shell with "Scrubed" branding |
| **Icons** | `src-tauri/icons/` | Full icon set |
| **Build config** | tauri.conf.json | App name, identifier, window size |

### ❌ Missing

| Item | Description |
|------|-------------|
| **Authentication** | No login; no JWT storage; no OAuth flow with `scrubed://auth/callback` |
| **API client** | No GraphQL/Apollo; no backend communication |
| **Scrubbing UI** | No account list, scan initiation, results, filters |
| **Platform integrations** | No Twitter/Reddit/LinkedIn API calls (backend has stubs; desktop would need local or backend-driven) |
| **Filter UI** | No keywords, dates, engagement thresholds |
| **Secure storage** | No tauri-plugin-store or keychain for tokens |
| **Download page integration** | No deep link to open desktop from web (e.g. `scrubed://scan`) |

---

## Desktop App Implementation Plan

### Phase 1: Auth & API (Agent 1)

**Goal:** Desktop app can log in and talk to backend.

1. **Backend: Desktop OAuth exchange**
   - Add `scrubed://auth/callback` to allowed redirect URIs
   - New endpoint: `POST /auth/desktop/exchange` (code + redirect_uri) → returns JWT

2. **Desktop: OAuth flow**
   - Login screen when unauthenticated
   - "Log in with Google/GitHub" (or existing providers) → opens system browser
   - Redirect to `scrubed://auth/callback?code=...`
   - Desktop receives deep link, extracts code, calls exchange endpoint
   - Store JWT in tauri-plugin-store (or secure storage)

3. **Desktop: API client**
   - Add `@sb/webapp-api-client` (or equivalent) to desktop
   - Configure Apollo/GraphQL with Authorization header from stored token
   - Base URL from env/config

4. **Desktop: Auth guard**
   - If no token → show login screen
   - If token → show main app

### Phase 2: Core Shell & Navigation (Agent 1)

**Goal:** Desktop has proper layout and navigation.

1. **Replace placeholder App**
   - Remove greet form
   - Add layout: sidebar or tab nav (Dashboard, Scan, Settings)
   - Reuse `webapp-core` components where possible (buttons, typography, etc.)

2. **Deep link handling**
   - `scrubed://auth/callback` → auth flow
   - `scrubed://scan` → open Scan tab
   - `scrubed://settings` → open Settings tab

3. **Menu bar**
   - File, Edit, View, Help (optional)

### Phase 3: Scrubbing Features (Agent 2)

**Goal:** Users can connect accounts, run scans, and delete from desktop.

1. **Settings / Connected accounts**
   - Same as web: list accounts, connect buttons
   - OAuth via system browser → `scrubed://auth/callback` (for platform OAuth, not app auth—may need separate callback path)
   - Use backend `connectScrubedAccount` mutation

2. **Scan flow**
   - Account selector
   - "Start scan" → `startScrubedScan`
   - Progress indicator (poll `scrubedScan` for status)
   - On complete → show results

3. **Results / Filter UI**
   - Post list with risk score, engagement, text
   - Filters: keywords, date range, engagement threshold (client-side filter on fetched posts, or backend filter params if added)
   - Checkbox select → "Delete selected" → `queueScrubedDeletions`

4. **Dashboard**
   - Usage stats from `scrubedUsage`
   - Quick links to Scan, Settings

### Phase 4: Distribution & Polish (Agent 2)

**Goal:** Ship installers and good UX.

1. **Build for all platforms**
   - Windows: .msi, .exe
   - macOS: .dmg, .app
   - Linux: .deb, .AppImage

2. **Code signing**
   - Windows: SignTool + EV cert
   - macOS: Notarization

3. **Auto-updates**
   - tauri-plugin-updater
   - GitHub Releases or S3

4. **Download page**
   - Host installers; desktop download page links to them

5. **Error handling**
   - Offline, auth expiry, scan failures

---

## Desktop Agent 1 Duties (Auth & Core Shell)

| Task | Priority | Est. |
|------|----------|------|
| Backend: desktop OAuth exchange endpoint | P0 | 1 day |
| Backend: allow scrubed://auth/callback | P0 | 0.5 day |
| Desktop: OAuth flow (system browser → deep link) | P0 | 1–2 days |
| Desktop: secure JWT storage (tauri-plugin-store) | P0 | 0.5 day |
| Desktop: API client with token | P0 | 1 day |
| Desktop: login screen + auth guard | P0 | 1 day |
| Desktop: main layout, nav (Dashboard, Scan, Settings) | P0 | 1 day |
| Desktop: deep link routing (scrubed://scan, etc.) | P1 | 0.5 day |

**Total:** ~6–8 days

---

## Desktop Agent 2 Duties (Scrubbing & Distribution)

| Task | Priority | Est. |
|------|----------|------|
| Settings – Connected accounts UI | P0 | 1 day |
| Scan – account selector + start scan | P0 | 1 day |
| Results – post list + filters + delete | P0 | 1–2 days |
| Dashboard – usage stats | P1 | 0.5 day |
| Filter UI (keywords, dates, engagement) | P1 | 1 day |
| Build matrix (win/mac/linux) | P1 | 1 day |
| Code signing setup | P2 | 1–2 days |
| Auto-update pipeline | P2 | 1 day |
| Error states, offline handling | P2 | 0.5 day |

**Total:** ~8–10 days

---

# Shared Backend Work (Either Agent)

The following backend items are prerequisites for both projects:

| Task | Owner | Notes |
|------|-------|-------|
| OAuth for Twitter | Agent 1 or 2 | Required for connect account |
| OAuth for Reddit | Agent 1 or 2 | PRAW or similar |
| OAuth for LinkedIn | Agent 1 or 2 | Official SDK |
| ScraperService.fetch_posts | Agent 1 or 2 | Replace stub with real API calls |
| DeletionService.process_deletion | Agent 1 or 2 | Replace stub with real delete API calls |
| Filter rules model (optional) | Agent 1 | If filter rules are stored server-side |

**Recommendation:** Assign platform integrations to one agent (e.g. Agent 1) so OAuth and API logic stay consistent.

---

# Agent Split Summary

## Agent 1: "Backend & Core UX"

**Focus:** API integration, auth, core user flows, backend platform integrations.

**Website:**
- GraphQL operations, hooks, Dashboard data
- Settings (accounts + filters)
- Scan page, Results page
- OAuth integration

**Desktop:**
- Backend desktop OAuth exchange
- Desktop OAuth flow, JWT storage
- API client, login screen
- Main layout, deep link routing

**Backend:**
- OAuth for Twitter, Reddit, LinkedIn
- ScraperService real implementation
- DeletionService real implementation

---

## Agent 2: "Marketing & Desktop Features"

**Focus:** Download page, marketing polish, desktop scrubbing UI, distribution.

**Website:**
- Download page (route, content, platform selector)
- Marketing header Download link
- Landing page Download CTA
- Sidebar/dashboard cleanup
- Copy & error polish

**Desktop:**
- Settings UI (connected accounts)
- Scan UI (account selector, start scan)
- Results UI (post list, filters, delete)
- Dashboard usage stats
- Build, code signing, auto-updates
- Error/offline handling

---

# Dependencies Between Agents

```
Agent 1 (Backend & Core UX)          Agent 2 (Marketing & Desktop)
         │                                        │
         ├─ OAuth endpoints ─────────────────────┼─► Desktop OAuth flow
         ├─ ScraperService ───────────────────────┼─► Scan/Results work
         ├─ GraphQL + hooks ───────────────────────┼─► Website Download page
         └─ connectScrubedAccount ─────────────────┼─► Settings (both)
```

**Suggested order:**
1. Agent 1: Backend OAuth + desktop auth + GraphQL layer
2. Agent 2: Download page + desktop shell polish (can start in parallel with Agent 1)
3. Agent 1: Scraper/Deletion services + website Settings/Scan/Results
4. Agent 2: Desktop Settings/Scan/Results + distribution

---

# File Reference

## Website

| Path | Purpose |
|------|---------|
| `packages/webapp/src/routes/home/` | Dashboard |
| `packages/webapp/src/routes/scan/` | Scan page |
| `packages/webapp/src/routes/results/` | Results page |
| `packages/webapp/src/routes/settings/` | Settings page |
| `packages/webapp/src/routes/landing/` | Landing page |
| `packages/webapp/src/routes/download/` | **To create** – Download page |
| `packages/webapp/src/app/config/routes.ts` | Route config |
| `packages/webapp-libs/webapp-api-client/` | GraphQL client – **add scrubed ops** |
| `packages/webapp/src/shared/components/layout/` | Layout, header, sidebar |

## Desktop

| Path | Purpose |
|------|---------|
| `packages/desktop/src/App.tsx` | Main app – **replace** |
| `packages/desktop/src-tauri/src/lib.rs` | Tauri commands |
| `packages/desktop/src-tauri/tauri.conf.json` | Tauri config |

## Backend

| Path | Purpose |
|------|---------|
| `packages/backend/apps/scrubed/` | Scrubed app |
| `packages/backend/apps/scrubed/schema.py` | GraphQL schema |
| `packages/backend/apps/scrubed/services/scraper.py` | **Stub – implement** |
| `packages/backend/apps/scrubed/services/deletion.py` | **Stub – implement** |

---

# Success Criteria

## Website

- [ ] Dashboard shows real usage stats (posts scanned, deleted, risk, accounts)
- [ ] Users can connect accounts via OAuth (at least one platform)
- [ ] Users can start a scan and see results
- [ ] Users can select posts and queue deletions
- [ ] Download page exists with platform-specific download buttons
- [ ] Marketing header has Download link
- [ ] Sidebar is Scrubed-focused (no boilerplate clutter)

## Desktop

- [ ] User can log in via OAuth (scrubed://auth/callback)
- [ ] JWT stored securely
- [ ] Desktop can fetch accounts, run scans, view results
- [ ] Users can delete posts from desktop
- [ ] Installers build for Windows, macOS, Linux
- [ ] Deep links work (scrubed://scan, scrubed://settings)

---

*End of document*
