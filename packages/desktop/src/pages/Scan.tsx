import { useEffect, useState } from "react";
import { fetchAccounts, startScan } from "../api/scrubed";
import type { Account } from "../api/scrubed";

interface ScanProps {
  onScanStarted: (scanId: string) => void;
}

export function Scan({ onScanStarted }: ScanProps) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [selectedAccountId, setSelectedAccountId] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetchAccounts()
      .then((data) => {
        setAccounts(data);
        if (data.length > 0 && !selectedAccountId) {
          setSelectedAccountId(data[0].id);
        }
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : "Failed to load accounts";
        setError(
          msg.includes("Network") || msg.includes("connection") || msg.includes("offline")
            ? "You appear to be offline. Check your connection and try again."
            : msg
        );
      })
      .finally(() => setLoading(false));
  }, []);

  const handleStartScan = async () => {
    if (!selectedAccountId) return;
    setScanning(true);
    setError(null);
    try {
      const result = await startScan(selectedAccountId);
      if (result?.scanId) {
        onScanStarted(result.scanId);
      } else {
        setError("Failed to start scan");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to start scan";
      setError(
        msg.includes("Network") || msg.includes("connection")
          ? "You appear to be offline. Check your connection and try again."
          : msg
      );
    } finally {
      setScanning(false);
    }
  };

  if (loading) {
    return (
      <div className="page">
        <h2>Scan your content</h2>
        <p className="text-muted">Loading accounts…</p>
      </div>
    );
  }

  if (accounts.length === 0) {
    return (
      <div className="page">
        <h2>Scan your content</h2>
        <p className="subtitle">
          Connect your social accounts and scan for risky content. We'll analyze your posts and flag
          items that could hurt your career.
        </p>
        <div className="card empty-state">
          <p>Connect an account in Settings to get started.</p>
          <p className="text-muted">Platform connections (Twitter, Reddit, LinkedIn) will be available after you connect your accounts.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Scan your content</h2>
      <p className="subtitle">
        Connect your social accounts and scan for risky content. We'll analyze your posts and flag
        items that could hurt your career.
      </p>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <div className="card">
        <h3>Select account</h3>
        <select
          className="select"
          value={selectedAccountId}
          onChange={(e) => setSelectedAccountId(e.target.value)}
        >
          {accounts.map((acc) => (
            <option key={acc.id} value={acc.id}>
              @{acc.handle} ({acc.platform})
            </option>
          ))}
        </select>

        <div className="scan-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleStartScan}
            disabled={scanning}
          >
            {scanning ? "Scanning…" : "Start scan"}
          </button>
        </div>

        {scanning && (
          <div className="progress-indicator">
            <div className="spinner" />
            <span>Scanning your content. This may take a few minutes.</span>
          </div>
        )}
      </div>
    </div>
  );
}
