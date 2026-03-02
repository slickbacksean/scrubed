import { useEffect, useState } from "react";
import { getCurrent, onOpenUrl } from "@tauri-apps/plugin-deep-link";
import { open } from "@tauri-apps/plugin-opener";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Scan } from "./pages/Scan";
import { Results } from "./pages/Results";
import { Settings } from "./pages/Settings";
import type { TabId } from "./components/Layout";
import { authStorage, initAuthFromStore, PENDING_CONNECT_KEY } from "./api/auth";
import { API_URL } from "./api/config";
import { connectAccount } from "./api/scrubed";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");
  const [scanId, setScanId] = useState<string | null>(null);
  const [deepLinkUrl, setDeepLinkUrl] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(() => authStorage.isAuthenticated());
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    initAuthFromStore().then(() => {
      setIsAuthenticated(authStorage.isAuthenticated());
      setAuthLoading(false);
    });
  }, []);

  useEffect(() => {
    const onAuthExpired = () => setIsAuthenticated(false);
    window.addEventListener("scrubed:auth-expired", onAuthExpired);
    return () => window.removeEventListener("scrubed:auth-expired", onAuthExpired);
  }, []);

  useEffect(() => {
    getCurrent().then((urls) => {
      if (urls?.length) {
        setDeepLinkUrl(urls[0]);
        handleDeepLink(urls[0]);
      }
    });

    const unlisten = onOpenUrl((urls) => {
      if (urls.length) {
        setDeepLinkUrl(urls[0]);
        handleDeepLink(urls[0]);
      }
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  }, []);

  async function handleDeepLink(url: string) {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "scrubed:") return;

      if (parsed.hostname === "scan") {
        setActiveTab("scan");
        return;
      }
      if (parsed.hostname === "settings") {
        setActiveTab("settings");
        return;
      }

      if (parsed.hostname === "auth") {
        const code = parsed.searchParams.get("code");
        const token = parsed.searchParams.get("token");
        const platform = parsed.searchParams.get("platform");
        if (token) {
          authStorage.setToken(token);
          setIsAuthenticated(true);
        } else if (code && !platform) {
          try {
            const res = await fetch(`${API_URL}/auth/desktop/exchange/`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                code,
                redirect_uri: "scrubed://auth/callback",
                backend: "google-oauth2",
              }),
            });
            const data = (await res.json()) as { access?: string; refresh?: string; error?: string };
            if (data.access) {
              authStorage.setToken(data.access);
              if (data.refresh) authStorage.setRefreshToken(data.refresh);
              setIsAuthenticated(true);
            }
          } catch {
            // Exchange failed
          }
        }
        if (code && platform) {
          const connectPlatform =
            platform ||
            (typeof sessionStorage !== "undefined" ? sessionStorage.getItem(PENDING_CONNECT_KEY) : null) ||
            "";
          if (connectPlatform) {
            try {
              const account = await connectAccount(connectPlatform, code);
              if (account) {
                window.dispatchEvent(new CustomEvent("scrubed:account-connected"));
              }
            } finally {
              try {
                sessionStorage.removeItem(PENDING_CONNECT_KEY);
              } catch {
                /* ignore */
              }
            }
          }
        }
      }
    } catch {
      // Ignore parse errors
    }
  }

  const handleScanStarted = (id: string) => {
    setScanId(id);
    setActiveTab("results");
  };

  if (authLoading) {
    return (
      <main className="container auth-required">
        <h1>Scrubed</h1>
        <p className="tagline">Loading…</p>
      </main>
    );
  }

  if (!isAuthenticated) {
    const handleLogIn = () => {
      open(`${API_URL}/auth/desktop/start/`);
    };

    return (
      <main className="container auth-required">
        <h1>Scrubed</h1>
        <p className="tagline">Clean your digital footprint</p>
        <div className="auth-card">
          <p>Sign in to continue.</p>
          <p className="text-muted">
            Click Log in to open your browser. After signing in with Google, you'll be redirected back
            to the desktop app via <code>scrubed://</code>.
          </p>
          {deepLinkUrl && (
            <p className="deep-link">
              Deep link received: <code>{deepLinkUrl}</code>
            </p>
          )}
          <button type="button" className="btn btn-primary" onClick={handleLogIn}>
            Log in with Google
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setIsAuthenticated(true)}
            style={{ marginTop: "0.5rem" }}
          >
            Continue without signing in (dev)
          </button>
        </div>
      </main>
    );
  }

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === "dashboard" && <Dashboard />}
      {activeTab === "scan" && <Scan onScanStarted={handleScanStarted} />}
      {activeTab === "results" && <Results scanId={scanId} />}
      {activeTab === "settings" && <Settings />}
    </Layout>
  );
}

export default App;
