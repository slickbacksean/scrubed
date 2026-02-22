/**
 * Simple auth storage for desktop app.
 * Agent 1 will replace with proper OAuth flow and secure storage.
 */
const TOKEN_KEY = "scrubed_access_token";
const REFRESH_KEY = "scrubed_refresh_token";

export const authStorage = {
  getAccessToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },

  setAccessToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  },

  getRefreshToken(): string | null {
    try {
      return localStorage.getItem(REFRESH_KEY);
    } catch {
      return null;
    }
  },

  setRefreshToken(token: string): void {
    localStorage.setItem(REFRESH_KEY, token);
  },

  clear(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },

  isAuthenticated(): boolean {
    return !!this.getAccessToken();
  },
};
