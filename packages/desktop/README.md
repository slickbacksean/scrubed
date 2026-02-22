# Scrubed Desktop

Cross-platform desktop application for Windows, macOS, and Linux. Built with Tauri 2 + React + TypeScript.

## Prerequisites

- **Rust** – [Install via rustup](https://rustup.rs/)
- **Node.js** & **pnpm** – From the monorepo root
- **Platform-specific:**
  - **macOS:** Xcode Command Line Tools (`xcode-select --install`)
  - **Windows:** Microsoft Visual C++ Build Tools
  - **Linux:** `libwebkit2gtk-4.1-dev`, `libgtk-3-dev`, etc. ([full list](https://tauri.app/start/prerequisites/))

## Development

From the monorepo root:

```bash
pnpm nx run desktop:dev
```

Or from this directory:

```bash
pnpm tauri dev
```

This starts the Vite dev server and opens the Tauri window.

## Build

```bash
pnpm nx run desktop:build
# or
cd packages/desktop && pnpm tauri build
```

Outputs are in `packages/desktop/src-tauri/target/release/bundle/`:
- **macOS:** `.dmg`, `.app`
- **Windows:** `.msi`, `.exe`
- **Linux:** `.deb`, `.AppImage`

## Custom Protocol

The app registers the `scrubed://` URL scheme for OAuth callbacks (Phase 2). Test with:

```bash
# macOS
open "scrubed://auth/callback?code=test123"

# Linux
xdg-open "scrubed://auth/callback?code=test123"
```

## Project Structure

```
packages/desktop/
├── src/                 # React frontend
├── src-tauri/           # Rust backend
│   ├── src/
│   │   ├── lib.rs       # App setup, deep-link registration
│   │   └── main.rs
│   ├── capabilities/    # Tauri permissions
│   └── icons/
├── project.json         # Nx targets
└── package.json
```
