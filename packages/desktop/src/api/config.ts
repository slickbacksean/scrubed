/**
 * API configuration for desktop app.
 * Set VITE_API_URL in .env (e.g. http://localhost:5001/api for local backend).
 */
export const API_URL =
  (typeof import.meta !== "undefined" && (import.meta as { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL) ||
  "http://localhost:5001/api";

export const GRAPHQL_URL = `${API_URL.replace(/\/$/, "")}/graphql/`;
