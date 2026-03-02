import { useEffect, useState } from "react";
import { fetchAccounts } from "../api/scrubed";
import type { Account } from "../api/scrubed";
import { MessageCircle, Twitter, Linkedin } from "lucide-react";
import { open } from "@tauri-apps/plugin-opener";
import { PENDING_CONNECT_KEY } from "../api/auth";

const PLATFORMS = [
  { id: "twitter", name: "Twitter / X", icon: Twitter },
  { id: "reddit", name: "Reddit", icon: MessageCircle },
  { id: "linkedin", name: "LinkedIn", icon: Linkedin },
];

const WEBAPP_BASE = "https://app.scrubed.com"; // Replace with actual webapp URL for OAuth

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
      .catch((err) => {
        const msg = err instanceof Error ? err.message : "Failed to load accounts";
        setError(
          msg.includes("Network") || msg.includes("connection") || msg.includes("offline")
            ? "You appear to be offline. Check your connection and try again."
            : msg
        );
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAccounts();
  }, []);

  const handleConnect = async (platformId: string) => {
    setConnecting(platformId);
    try {
      try {
        sessionStorage.setItem(PENDING_CONNECT_KEY, platformId);
      } catch {
        /* ignore */
      }
      const authUrl = `${WEBAPP_BASE}/auth/connect?platform=${platformId}&redirect=scrubed://auth/callback`;
      await open(authUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to open browser");
    } finally {
      setConnecting(null);
    }
  };

  useEffect(() => {
    const onAccountConnected = () => loadAccounts();
    window.addEventListener("scrubed:account-connected", onAccountConnected);
    return () => window.removeEventListener("scrubed:account-connected", onAccountConnected);
  }, []);

  const isConnected = (platformId: string) =>
    accounts.some((a) => a.platform.toLowerCase() === platformId.toLowerCase());

  if (loading && accounts.length === 0) {
    return (
      <div className="page">
        <h2>Settings</h2>
        <p className="text-muted">Loading connected accounts…</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Settings</h2>
      <p className="subtitle">Manage your connected accounts and filter rules.</p>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <div className="card">
        <h3>Connected accounts</h3>
        <p className="text-muted">
          Connect Twitter, Reddit, LinkedIn, and more to scan and clean your content.
        </p>

        {accounts.length > 0 && (
          <ul className="account-list">
            {accounts.map((acc) => (
              <li key={acc.id} className="account-item">
                <span className="account-handle">@{acc.handle}</span>
                <span className="account-platform">{acc.platform}</span>
                <span className="account-date">
                  Connected {new Date(acc.connectedAt).toLocaleDateString()}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="platform-buttons">
          {PLATFORMS.map(({ id, name, icon: Icon }) => {
            const connected = isConnected(id);
            return (
              <button
                key={id}
                type="button"
                className="btn btn-secondary"
                onClick={() => handleConnect(id)}
                disabled={connecting !== null}
              >
                <Icon size={18} />
                {connecting === id ? "Connecting…" : connected ? `${name} (connected)` : `Connect ${name}`}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card">
        <h3>Filter rules</h3>
        <p className="text-muted">
          Set keywords, date ranges, and engagement thresholds to customize what gets flagged.
        </p>
        <p className="text-muted">Filter configuration coming soon.</p>
      </div>
    </div>
  );
}
