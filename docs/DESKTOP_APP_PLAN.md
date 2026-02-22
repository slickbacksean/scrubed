# Scrubed Desktop App – Build Plan

Cross-platform desktop application for Windows, macOS, and Linux. No mobile.

---

## 1. Technology Choice

### Recommended: **Tauri 2.x**

| Factor | Tauri | Electron |
|--------|-------|----------|
| **Bundle size** | ~3–15 MB | ~150–200 MB |
| **Memory** | Native (Rust) | Chromium process |
| **Security** | Rust core, minimal surface | Full Chromium |
| **Code signing** | Straightforward | Straightforward |
| **React support** | ✅ First-class | ✅ First-class |
| **Maturity** | Growing, v2 stable | Mature |

**Why Tauri over Electron**
- Smaller installers and lower memory use
- Rust backend for secure token storage and platform APIs
- Reuses existing React/TypeScript stack
- Good fit for privacy-focused product

**Alternative:** Electron if you prefer maximum ecosystem maturity and are fine with larger bundles.

---

## 2. Architecture Overview

### Phase 1: Thin Client (Fastest Path)
Desktop app = packaged webview pointing at your webapp. Minimal new code.

- **Pros:** Ship quickly, reuse webapp
- **Cons:** Still server-dependent, not “data stays on device”

### Phase 2: Hybrid (Recommended Path)
Desktop app has its own UI and local logic, but still uses backend for auth and billing.

- **Pros:** Better UX, local storage, custom protocol
- **Cons:** Some backend dependency remains

### Phase 3: Full Local (Redact-style)
OAuth and platform APIs handled entirely in the desktop app. Backend only for account, billing, and optional sync.

- **Pros:** Strong privacy story, “data never leaves device”
- **Cons:** Most work; each platform (Discord, Twitter, etc.) needs its own integration

**Recommended:** Start with Phase 2, then move toward Phase 3 as platform integrations are added.

---

## 3. Project Structure

```
packages/
├── desktop/                    # New Tauri app
│   ├── src-tauri/              # Rust backend
│   │   ├── src/
│   │   │   ├── main.rs
│   │   │   ├── lib.rs
│   │   │   ├── auth.rs         # OAuth, token storage
│   │   │   ├── platform/       # Discord, Twitter, etc. (Phase 3)
│   │   │   └── ...
│   │   ├── Cargo.toml
│   │   └── tauri.conf.json
│   ├── src/                    # React frontend (shared with webapp where possible)
│   │   ├── main.tsx
│   │   ├── App.tsx
│   │   └── ...
│   ├── package.json
│   └── tauri.conf.json
├── webapp/                     # Existing
├── webapp-libs/                # Shared libs (core, api-client, etc.)
└── ...
```

---

## 4. Shared Code Strategy

| Layer | Webapp | Desktop | Shared? |
|-------|--------|---------|---------|
| **UI components** | ✅ | ✅ | `@sb/webapp-core` (buttons, typography, etc.) |
| **API client** | ✅ | ✅ | `@sb/webapp-api-client` (GraphQL, auth) |
| **Routing** | React Router | React Router | Shared routes where applicable |
| **Auth flow** | Cookie-based | Token in secure storage | Different; desktop needs custom |
| **Platform integrations** | N/A | Rust/Node | Desktop-only |

**Create:** `packages/desktop-libs/` or extend `webapp-core` with platform-agnostic modules that work in both web and Tauri.

---

## 5. Authentication for Desktop

Current web flow: OAuth redirect → backend → HTTP-only cookies → webapp.

Desktop flow:

1. **Custom URL scheme:** `scrubed://auth/callback?code=...`
2. **OAuth:** User opens system browser → provider → redirects to `scrubed://`
3. **Tauri:** Registers `scrubed://` handler, receives code
4. **Backend:** New endpoint `POST /auth/desktop/exchange` accepts `code` + `redirect_uri=scrubed://auth/callback`, returns JWT
5. **Storage:** JWT stored via Tauri’s secure storage (e.g. `tauri-plugin-store` or OS keychain)

**Backend changes:**
- Add `scrubed://auth/callback` to `SOCIAL_AUTH_ALLOWED_REDIRECT_HOSTS` (or equivalent)
- New REST endpoint for desktop code exchange
- Support `redirect_uri` in OAuth config for desktop

---

## 6. Build & Distribution

### 6.1 Development
```bash
pnpm nx run desktop:dev
# or
cd packages/desktop && pnpm tauri dev
```

### 6.2 Production Builds
```bash
pnpm nx run desktop:build
# Produces:
# - Windows: .msi, .exe (NSIS)
# - macOS: .dmg, .app
# - Linux: .deb, .AppImage
```

### 6.2 Code Signing (Required for trust)

| Platform | Tool | Notes |
|----------|------|-------|
| **Windows** | SignTool + EV cert | Authenticode; EV for SmartScreen |
| **macOS** | Apple Developer cert | Notarization required |
| **Linux** | GPG (optional) | Less critical |

### 6.3 Auto-Updates
- **Tauri:** `tauri-plugin-updater` with GitHub Releases or S3
- **Flow:** App checks version → downloads update → prompts user → installs on restart

---

## 7. Phased Implementation Plan

### Phase 1: Foundation (Weeks 1–2)
- [x] Add `packages/desktop` with Tauri 2 + React + Vite
- [x] Configure Nx project for `desktop`
- [x] Basic window: minimal React shell with Scrubed branding
- [x] Custom protocol `scrubed://` registration (deep-link plugin)
- [ ] Build for all three platforms locally (requires Rust: https://rustup.rs)

### Phase 2: Auth & API (Weeks 3–4)
- [ ] Backend: desktop OAuth exchange endpoint
- [ ] Backend: allow `scrubed://auth/callback` redirect
- [ ] Desktop: OAuth flow using system browser
- [ ] Desktop: secure JWT storage (Tauri store or keychain)
- [ ] Desktop: API client with stored token (reuse `webapp-api-client`)
- [ ] Desktop: login screen when unauthenticated

### Phase 3: Native Shell (Weeks 5–6)
- [ ] Replace thin-client webview with React app
- [ ] Share `webapp-core` components
- [ ] Desktop-specific layout (no marketing header, etc.)
- [ ] Deep links: `scrubed://scan`, `scrubed://settings`
- [ ] System tray (optional)
- [ ] Menu bar (File, Edit, View, Help)

### Phase 4: Platform Integrations (Ongoing)
- [ ] Discord: OAuth + API (local token storage)
- [ ] Twitter/X: OAuth 2.0 + API
- [ ] Reddit: OAuth + API
- [ ] Facebook: OAuth + API
- [ ] Each platform: connect, scan, delete flows

*Note:* Current backend does scraping/deletion server-side. Moving to “local-first” means reimplementing platform clients in Rust or Node inside the desktop app. Phase 4 can start with backend-driven flows and migrate to local over time.

### Phase 5: Distribution (Weeks 7–8)
- [ ] Code signing setup (certs, CI)
- [ ] GitHub Actions (or similar) for build matrix: win/mac/linux
- [ ] Auto-update pipeline
- [ ] Download page on scrubed.com

### Phase 6: Polish
- [ ] Installer UX (welcome, shortcuts, etc.)
- [ ] Crash reporting (e.g. Sentry)
- [ ] Analytics (opt-in, privacy-preserving)
- [ ] Offline handling and error states

---

## 8. Nx Integration

```json
// packages/desktop/project.json
{
  "name": "desktop",
  "targets": {
    "build": {
      "executor": "nx:run-commands",
      "options": {
        "command": "pnpm tauri build",
        "cwd": "packages/desktop"
      }
    },
    "dev": {
      "executor": "nx:run-commands",
      "options": {
        "command": "pnpm tauri dev",
        "cwd": "packages/desktop"
      }
    }
  }
}
```

---

## 9. Dependencies to Add

**Desktop package:**
```json
{
  "dependencies": {
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "@sb/webapp-core": "workspace:*",
    "@sb/webapp-api-client": "workspace:*"
  },
  "devDependencies": {
    "@tauri-apps/cli": "^2.0.0"
  }
}
```

**Rust (Cargo.toml):**
```toml
[dependencies]
tauri = { version = "2", features = ["..."] }
tauri-plugin-shell = "2"
tauri-plugin-store = "2"   # Secure storage
serde = "1"
serde_json = "1"
```

---

## 10. Risks & Mitigations

| Risk | Mitigation |
|------|-------------|
| Platform API changes | Abstract platform clients; version and document integrations |
| OAuth redirect issues | Test `scrubed://` on each OS; fallback to localhost if needed |
| Code signing cost | ~$300–500/year for Apple + Windows EV |
| Tauri maturity | Use v2; have Electron as fallback if needed |

---

## 11. Success Criteria

- [ ] Installable on Windows 10+, macOS 10.15+, Ubuntu 20.04+
- [ ] OAuth login works for all supported providers
- [ ] Core flows (connect, scan, delete) work from desktop
- [ ] Auto-updates functional
- [ ] Signed installers (no SmartScreen/ Gatekeeper warnings for new users)
- [ ] Bundle size < 50 MB per platform

---

## 12. Next Steps

1. Confirm Tauri vs Electron.
2. Create `packages/desktop` with `pnpm create tauri-app` (or manual setup).
3. Implement Phase 1 (foundation) and validate builds on all platforms.
4. Implement Phase 2 (auth) and test end-to-end login.
5. Iterate on Phases 3–6 based on product priorities.
