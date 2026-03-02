/**
 * Auth storage for desktop app.
 * Uses tauri-plugin-store for secure JWT persistence when running in Tauri.
 * localStorage is used for sync reads; store is synced on init and on set.
 */
const TOKEN_KEY = "scrubed_access_token";
export const PENDING_CONNECT_KEY = "scrubed_pending_connect_platform";
const REFRESH_KEY = "scrubed_refresh_token";

let store: import("@tauri-apps/plugin-store").Store | null = null;

export async function initAuthFromStore(): Promise<void> {
  try {
    const { load } = await import("@tauri-apps/plugin-store");
    store = await load("auth-store.json");
    const token = await store.get<string>(TOKEN_KEY);
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
      const refresh = await store.get<string>(REFRESH_KEY);
      if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
    }
  } catch {
    // Not in Tauri or store unavailable
  }
}

async function persistToStore(key: string, value: string): Promise<void> {
  if (!store) {
    try {
      const { load } = await import("@tauri-apps/plugin-store");
      store = await load("auth-store.json");
    } catch {
      return;
    }
  }
  try {
    await store!.set(key, value);
    await store!.save();
  } catch {
    // ignore
  }
}

async function removeFromStore(key: string): Promise<void> {
  if (!store) return;
  try {
    await store.delete(key);
    await store.save();
  } catch {
    // ignore
  }
}

export const authStorage = {
  getToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },

  setToken(token: string): void {
    try {
      localStorage.setItem(TOKEN_KEY, token);
      persistToStore(TOKEN_KEY, token);
    } catch {
      // Storage may be unavailable
    }
  },

  getRefreshToken(): string | null {
    try {
      return localStorage.getItem(REFRESH_KEY);
    } catch {
      return null;
    }
  },

  setRefreshToken(token: string): void {
    try {
      localStorage.setItem(REFRESH_KEY, token);
      persistToStore(REFRESH_KEY, token);
    } catch {
      // Storage may be unavailable
    }
  },

  clear(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_KEY);
      removeFromStore(TOKEN_KEY);
      removeFromStore(REFRESH_KEY);
      window.dispatchEvent(new CustomEvent("scrubed:auth-expired"));
    } catch {
      // Storage may be unavailable
    }
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
