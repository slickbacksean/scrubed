import { useEffect, useState } from "react";
import { fetchAccounts } from "../api/scrubed";
import type { Account } from "../api/scrubed";
import { open } from "@tauri-apps/plugin-opener";
import "./Settings.css";

const PLATFORMS = [
  { id: "twitter", name: "Twitter / X", icon: "𝕏" },
  { id: "reddit", name: "Reddit", icon: "📱" },
  { id: "linkedin", name: "LinkedIn", icon: "💼" },
];

export function Settings() {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [connecting, setConnecting] = useState<string | null>(null);

  const loadAccounts = () => {
    setLoading(true);
    setError(null);
    fetchAccounts()
      .then(setAccounts)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load accounts"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleConnect = async (platformId: string) => {
    setConnecting(platformId);
    try {
      const webAuthUrl = `${import.meta.env.VITE_WEBAPP_URL || "https://app.scrubed.com"}/auth/connect/${platformId}`;
      await open(webAuthUrl);
      setError("After connecting in the browser, return here. OAuth code exchange will be handled by Agent 1.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to open browser");
    } finally {
      setConnecting(null);
    }
  };

  const isConnected = (platformId: string) =>
    accounts.some((a) => a.platform.toLowerCase() === platformId.toLowerCase());

  if (loading) {
    return (
      <div className="settings">
        <h2>Settings</h2>
        <p className="loading">Loading connected accounts…</p>
      </div>
    );
  }

  return (
    <div className="settings">
      <h2>Settings</h2>
      <p className="subtitle">Manage your connected accounts and filter rules.</p>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      <section className="section">
        <h3>Connected accounts</h3>
        <p className="section-desc">
          Connect Twitter, Reddit, LinkedIn, and more to scan and clean your content.
        </p>

        {accounts.length > 0 && (
          <ul className="account-list">
            {accounts.map((acc) => (
              <li key={acc.id} className="account-item">
                <span className="account-platform">{acc.platform}</span>
                <span className="account-handle">@{acc.handle}</span>
                <span className="account-date">
                  Connected {acc.connectedAt ? new Date(acc.connectedAt).toLocaleDateString() : "—"}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="connect-buttons">
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`connect-btn ${isConnected(p.id) ? "connected" : ""}`}
              onClick={() => !isConnected(p.id) && handleConnect(p.id)}
              disabled={connecting === p.id}
            >
              <span className="platform-icon">{p.icon}</span>
              <span>{isConnected(p.id) ? `${p.name} ✓` : `Connect ${p.name}`}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="section">
        <h3>Filter rules</h3>
        <p className="section-desc">
          Set keywords, date ranges, and engagement thresholds to customize what gets flagged.
        </p>
        <p className="coming-soon">Filter rules UI coming soon.</p>
      </section>
    </div>
  );
}
