# Agent 2 Instructions: Marketing & Desktop Features

**Role:** Marketing & Desktop Features Agent  
**Focus:** Download page, marketing polish, desktop scrubbing UI, distribution.

Use this document as your primary instruction set when working on the Scrubed project.

---

## Your Scope

You own:

1. **Website:** Download page, Download link in marketing header, Landing page Download CTA, Sidebar cleanup, Dashboard cleanup, copy & error polish
2. **Desktop:** Settings UI, Scan UI, Results UI, Dashboard usage stats, Filter UI, Build matrix, code signing, auto-updates, error/offline handling

---

## Codebase Context

### Website (`packages/webapp`)

- **Framework:** React 18, TypeScript, Vite, React Router, Apollo Client, Tailwind
- **Existing:** Landing, Pricing, Features, How it works, Auth, Layouts
- **Marketing header:** `packages/webapp/src/shared/components/layout/marketingHeader/`
- **Sidebar:** `packages/webapp/src/shared/components/layout/sidebar/sidebar.component.tsx` (currently has boilerplate: Payments, Subscriptions, Content items, Documents, CRUD)
- **Routes:** `packages/webapp/src/app/config/routes.ts` – add `download` to ScrubedRoutesConfig

### Desktop (`packages/desktop`)

- **Framework:** Tauri 2, React, Vite
- **Existing:** Basic window, deep linking (`scrubed://`), single instance
- **Assumption:** Agent 1 will provide auth, API client, and main layout. You build the scrubbing UI inside that layout.

---

## Task List (In Order)

### Phase 1: Website Download Page & Marketing

| # | Task | Location | Priority |
|---|------|----------|----------|
| 1 | Add `download` to ScrubedRoutesConfig | `packages/webapp/src/app/config/routes.ts` | P0 |
| 2 | Create download route and component | `packages/webapp/src/routes/download/` | P0 |
| 3 | Download page – Hero: "Download Scrubed for desktop" | download.component.tsx | P0 |
| 4 | Download page – Platform selector (Windows, macOS, Linux) | Download page | P0 |
| 5 | Download page – Download buttons (links to GitHub Releases or placeholder URLs) | Download page | P0 |
| 6 | Download page – System requirements, deep link info (scrubed://) | Download page | P1 |
| 7 | Add "Download" link to marketing header nav | `marketingHeader.component.tsx` | P1 |
| 8 | Landing page – Add "Download for desktop" secondary CTA in hero | `landing.component.tsx` | P1 |
| 9 | Add download route to router | `packages/webapp/src/app/providers/router.tsx` (or equivalent) | P0 |

### Phase 2: Website Cleanup & Polish

| # | Task | Location | Priority |
|---|------|----------|----------|
| 10 | Sidebar – Remove/hide: Payments, Subscriptions, Content items, Documents, CRUD | `sidebar.component.tsx` | P1 |
| 11 | Sidebar – Keep: Dashboard, Scan, Settings, Profile, Logout, Privacy, T&C | Sidebar | P1 |
| 12 | Dashboard – Remove boilerplate items (Payments, Subscriptions, etc.) | `home.component.tsx` | P1 |
| 13 | Dashboard – Keep: Scan, Settings; add "Recent scans" if applicable | Dashboard | P1 |
| 14 | Copy & error state polish across Scan, Results, Settings | All relevant pages | P2 |

### Phase 3: Desktop Scrubbing UI

*Prerequisite: Agent 1 has implemented auth, API client, and main layout.*

| # | Task | Location | Priority |
|---|------|----------|----------|
| 15 | Desktop Settings – Connected accounts list | Desktop | P0 |
| 16 | Desktop Settings – Connect buttons per platform | Desktop | P0 |
| 17 | Desktop Scan – Account selector | Desktop | P0 |
| 18 | Desktop Scan – "Start scan" button, progress indicator | Desktop | P0 |
| 19 | Desktop Results – Post list (text, risk score, engagement, posted_at) | Desktop | P0 |
| 20 | Desktop Results – Filters (keywords, date range, engagement threshold) | Desktop | P1 |
| 21 | Desktop Results – Checkbox select, "Delete selected" | Desktop | P0 |
| 22 | Desktop Dashboard – Usage stats (use scrubedUsage) | Desktop | P1 |

### Phase 4: Desktop Distribution & Polish

| # | Task | Location | Priority |
|---|------|----------|----------|
| 23 | Build for Windows (.msi, .exe) | `packages/desktop/` | P1 |
| 24 | Build for macOS (.dmg, .app) | Desktop | P1 |
| 25 | Build for Linux (.deb, .AppImage) | Desktop | P1 |
| 26 | Code signing setup (Windows SignTool, macOS notarization) | CI / config | P2 |
| 27 | Auto-update pipeline (tauri-plugin-updater, GitHub Releases) | Desktop | P2 |
| 28 | Error handling: offline, auth expiry, scan failures | Desktop | P2 |

---

## Implementation Notes

### Download Page Structure

```
/download
├── Hero: "Download Scrubed for desktop"
├── Platform selector: [Windows] [macOS] [Linux]
├── Download buttons (or "Coming soon" if builds not ready)
├── System requirements (e.g. Windows 10+, macOS 10.15+, Ubuntu 20.04+)
└── Note: "Uses scrubed:// for secure sign-in"
```

### Download Button URLs

Until installers exist, use placeholder URLs or "Coming soon" state. When Agent 1 or CI produces builds, link to:
- GitHub Releases: `https://github.com/<org>/<repo>/releases`
- Or S3/CDN URLs for each platform artifact

### Sidebar Cleanup

Remove or hide (e.g. via feature flag or conditional):
- Payments
- Subscriptions
- Content items
- Documents
- CRUD

Keep:
- Dashboard
- Scan
- Settings
- Profile (if in sidebar)
- Logout (if in sidebar)
- Privacy policy
- Terms and conditions

### Desktop UI Assumptions

- Agent 1 provides: main layout with tabs/sidebar (Dashboard, Scan, Settings), auth guard, API client
- You implement: the content of each tab (Settings content, Scan content, Results content, Dashboard content)
- Reuse `@sb/webapp-core` components (buttons, typography, etc.) where possible

### Filter UI (Desktop Results)

- Keywords: text input, comma-separated
- Date range: from/to date pickers
- Engagement threshold: slider or number input
- Apply filters client-side on the post list (or pass to backend if filter API exists)

---

## File Reference

| Path | Purpose |
|------|---------|
| `packages/webapp/src/app/config/routes.ts` | Add download route |
| `packages/webapp/src/routes/download/` | **Create** – Download page |
| `packages/webapp/src/shared/components/layout/marketingHeader/marketingHeader.component.tsx` | Add Download link |
| `packages/webapp/src/routes/landing/landing.component.tsx` | Add Download CTA |
| `packages/webapp/src/shared/components/layout/sidebar/sidebar.component.tsx` | Cleanup boilerplate |
| `packages/webapp/src/routes/home/home.component.tsx` | Dashboard cleanup |
| `packages/desktop/src/` | Desktop UI components |
| `packages/desktop/src-tauri/tauri.conf.json` | Tauri config (updater, etc.) |

---

## Success Criteria (Your Deliverables)

- [ ] Download page exists at `/download` with platform selector and download buttons
- [ ] Marketing header has "Download" link
- [ ] Landing page has "Download for desktop" CTA
- [ ] Sidebar is Scrubed-focused (no Payments, Subscriptions, Content items, Documents, CRUD)
- [ ] Dashboard shows only Scrubed-relevant items (Scan, Settings)
- [ ] Desktop: Settings shows connected accounts and connect buttons
- [ ] Desktop: Scan has account selector and start scan
- [ ] Desktop: Results shows post list with filters and delete actions
- [ ] Desktop: Dashboard shows usage stats
- [ ] Desktop: Builds for Windows, macOS, Linux (or build pipeline configured)
- [ ] Error states and offline handling where appropriate

---

## Dependencies

**You depend on Agent 1 for:**
- Auth and API client (desktop) – required before implementing desktop Settings/Scan/Results
- GraphQL operations and hooks – you'll use these in desktop
- connectScrubedAccount working – your Settings connect buttons depend on this

**You can start in parallel:**
- Download page (no dependency)
- Marketing header Download link
- Landing page Download CTA
- Sidebar and Dashboard cleanup

**Suggested order:**
1. Do Download page + marketing updates first (no blockers)
2. Do Sidebar + Dashboard cleanup
3. Wait for Agent 1's desktop auth/layout, then implement desktop Settings/Scan/Results
4. Build matrix and distribution last

---

*End of Agent 2 Instructions*
