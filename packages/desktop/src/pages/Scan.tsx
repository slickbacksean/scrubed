import { useEffect, useState } from "react";
import { fetchAccounts, startScan } from "../api/scrubed";
import type { Account } from "../api/scrubed";
import "./Scan.css";

interface ScanProps {
  onScanStarted?: (scanId: string) => void;
  onNavigateToResults?: () => void;
}

export function Scan({ onScanStarted, onNavigateToResults }: ScanProps) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchAccounts()
      .then((data) => {
        if (!cancelled) {
          setAccounts(data);
          if (data.length > 0 && !selectedAccountId) {
            setSelectedAccountId(data[0].id);
          }
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load accounts");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleStartScan = async () => {
    if (!selectedAccountId) {
      setError("Please select an account.");
      return;
    }
    setScanning(true);
    setError(null);
    setProgress("Starting scan…");
    try {
      const result = await startScan(selectedAccountId);
      if (result) {
        setProgress("Scan started. Fetching posts…");
        onScanStarted?.(result.scanId);
        setProgress("Scan in progress. Check Results for updates.");
        onNavigateToResults?.();
      } else {
        setError("Failed to start scan.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to start scan");
    } finally {
      setScanning(false);
      setProgress(null);
    }
  };

  if (loading) {
    return (
      <div className="scan">
        <h2>Scan your content</h2>
        <p className="loading">Loading accounts…</p>
      </div>
    );
  }

  return (
    <div className="scan">
      <h2>Scan your content</h2>
      <p className="subtitle">
        Connect your social accounts and scan for risky content. We'll analyze your posts and flag items that could
        hurt your career.
      </p>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      {accounts.length === 0 ? (
        <div className="empty-state">
          <p>No connected accounts. Connect an account in Settings first.</p>
        </div>
      ) : (
        <div className="scan-form">
          <div className="form-group">
            <label htmlFor="account-select">Account</label>
            <select
              id="account-select"
              value={selectedAccountId}
              onChange={(e) => setSelectedAccountId(e.target.value)}
              disabled={scanning}
            >
              {accounts.map((acc) => (
                <option key={acc.id} value={acc.id}>
                  {acc.platform} – @{acc.handle}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="start-scan-btn"
            onClick={handleStartScan}
            disabled={scanning}
          >
            {scanning ? "Scanning…" : "Start scan"}
          </button>

          {progress && <p className="progress-text">{progress}</p>}
        </div>
      )}
    </div>
  );
}
