import { useEffect, useState } from "react";
import { fetchUsage, fetchAccounts } from "../api/scrubed";
import type { Usage } from "../api/scrubed";
import { BarChart3, Trash2, Shield, Link2 } from "lucide-react";

export function Dashboard() {
  const [usage, setUsage] = useState<Usage | null>(null);
  const [accountsCount, setAccountsCount] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    Promise.all([fetchUsage(), fetchAccounts()])
      .then(([usageData, accounts]) => {
        if (!cancelled) {
          setUsage(usageData ?? null);
          setAccountsCount(accounts?.length ?? 0);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const msg = err instanceof Error ? err.message : "Failed to load usage";
          setError(
            msg.includes("Network") || msg.includes("connection") || msg.includes("offline")
              ? "You appear to be offline. Check your connection and try again."
              : msg
          );
        }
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
      <div className="page">
        <h2>Dashboard</h2>
        <p className="text-muted">Loading usage stats…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h2>Dashboard</h2>
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  const stats = [
    {
      label: "Posts scanned",
      value: usage?.postsScanned ?? 0,
      icon: BarChart3,
    },
    {
      label: "Posts deleted",
      value: usage?.postsDeleted ?? 0,
      icon: Trash2,
    },
    {
      label: "Risk score (avg)",
      value: usage?.riskAvg != null ? usage.riskAvg.toFixed(1) : "0",
      icon: Shield,
    },
    {
      label: "Connected accounts",
      value: accountsCount ?? "—",
      icon: Link2,
    },
  ];

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <p className="subtitle">Overview of your digital footprint and usage.</p>

      <div className="stats-grid">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="stat-card">
            <div className="stat-header">
              <Icon size={20} />
              <span>{label}</span>
            </div>
            <p className="stat-value">{value}</p>
          </div>
        ))}
      </div>

      <div className="card info-card">
        <h3>Welcome to Scrubed</h3>
        <p>
          Clean your digital footprint before your next job interview. Connect your social accounts,
          scan for risky content, and delete with confidence.
        </p>
        <p>Start by connecting an account in Settings, then run a scan.</p>
      </div>
    </div>
  );
}
