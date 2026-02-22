import { useEffect, useState } from "react";
import { fetchUsage } from "../api/scrubed";
import type { Usage } from "../api/scrubed";
import "./Dashboard.css";

export function Dashboard() {
  const [usage, setUsage] = useState<Usage | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchUsage()
      .then((data) => {
        if (!cancelled) setUsage(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load usage");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="dashboard">
        <h2>Dashboard</h2>
        <p className="loading">Loading usage stats…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard">
        <h2>Dashboard</h2>
        <div className="error-state">
          <p>Could not load usage stats.</p>
          <p className="error-detail">{error}</p>
        </div>
      </div>
    );
  }

  const stats = usage ?? {
    postsScanned: 0,
    postsDeleted: 0,
    riskAvg: 0,
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <p className="subtitle">Overview of your digital footprint and usage.</p>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">Posts scanned</span>
          <span className="stat-value">{stats.postsScanned}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Posts deleted</span>
          <span className="stat-value">{stats.postsDeleted}</span>
        </div>
        <div className="stat-card">
          <span className="stat-label">Risk score (avg)</span>
          <span className="stat-value">{typeof stats.riskAvg === "number" ? stats.riskAvg.toFixed(1) : "0"}</span>
        </div>
      </div>

      <div className="welcome-card">
        <h3>Welcome to Scrubed</h3>
        <p>
          Clean your digital footprint before your next job interview. Connect your social accounts, scan for risky
          content, and delete with confidence.
        </p>
        <p>Start by connecting an account in Settings, then run a scan.</p>
      </div>
    </div>
  );
}
