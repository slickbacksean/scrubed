/**
 * API configuration for the desktop app.
 * VITE_API_URL should point to the backend (e.g. http://localhost:8000/api for local dev).
 */
export const API_BASE_URL =
  (typeof import.meta !== "undefined" && (import.meta as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL) ||
  "http://localhost:8000/api";

export const GRAPHQL_URL = `${API_BASE_URL.replace(/\/$/, "")}/graphql/`;
