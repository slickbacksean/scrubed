import { useEffect, useState } from "react";
import { fetchScan, queueDeletions } from "../api/scrubed";
import type { Post } from "../api/scrubed";

interface ResultsProps {
  scanId: string | null;
}

export function Results({ scanId }: ResultsProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);
  const [keywords, setKeywords] = useState("");
  const [engagementMin, setEngagementMin] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  useEffect(() => {
    if (!scanId) return;
    setLoading(true);
    setError(null);
    fetchScan(scanId)
      .then((scan) => {
        setPosts(scan?.posts ?? []);
      })
      .catch((err) => {
        const msg = err instanceof Error ? err.message : "Failed to load results";
        setError(
          msg.includes("Network") || msg.includes("connection") || msg.includes("offline")
            ? "You appear to be offline. Check your connection and try again."
            : msg
        );
      })
      .finally(() => setLoading(false));
  }, [scanId]);

  const filteredPosts = posts.filter((post) => {
    if (keywords.trim()) {
      const terms = keywords.toLowerCase().split(",").map((s) => s.trim()).filter(Boolean);
      const text = post.text.toLowerCase();
      if (!terms.some((t) => text.includes(t))) return false;
    }
    if (engagementMin !== "") {
      const min = Number(engagementMin);
      if (!Number.isNaN(min) && post.engagementCount < min) return false;
    }
    if (dateFrom) {
      if (new Date(post.postedAt) < new Date(dateFrom)) return false;
    }
    if (dateTo) {
      if (new Date(post.postedAt) > new Date(dateTo)) return false;
    }
    return true;
  });

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filteredPosts.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredPosts.map((p) => p.id)));
    }
  };

  const handleDeleteSelected = async () => {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return;
    setDeleting(true);
    setError(null);
    try {
      const ok = await queueDeletions(ids);
      if (ok) {
        setSelectedIds(new Set());
        setPosts((prev) => prev.filter((p) => !ids.includes(p.id)));
      } else {
        setError("Failed to queue deletions");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to delete";
      setError(
        msg.includes("Network") || msg.includes("connection") || msg.includes("offline")
          ? "You appear to be offline. Check your connection and try again."
          : msg
      );
    } finally {
      setDeleting(false);
    }
  };

  if (!scanId) {
    return (
      <div className="page">
        <h2>Scan results</h2>
        <p className="text-muted">Run a scan first to see results here.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="page">
        <h2>Scan results</h2>
        <p className="text-muted">Loading results…</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Scan results</h2>
      <p className="subtitle">
        Preview posts flagged for deletion. Review and confirm before we remove anything.
      </p>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      <div className="card filters-card">
        <h3>Filters</h3>
        <div className="filters-grid">
          <div>
            <label htmlFor="keywords">Keywords (comma-separated)</label>
            <input
              id="keywords"
              type="text"
              className="input"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. politics, rant"
            />
          </div>
          <div>
            <label htmlFor="engagement">Min engagement</label>
            <input
              id="engagement"
              type="number"
              className="input"
              value={engagementMin}
              onChange={(e) => setEngagementMin(e.target.value)}
              placeholder="0"
            />
          </div>
          <div>
            <label htmlFor="dateFrom">From date</label>
            <input
              id="dateFrom"
              type="date"
              className="input"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="dateTo">To date</label>
            <input
              id="dateTo"
              type="date"
              className="input"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="card">
        <div className="results-header">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={filteredPosts.length > 0 && selectedIds.size === filteredPosts.length}
              onChange={toggleSelectAll}
            />
            Select all
          </label>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDeleteSelected}
            disabled={selectedIds.size === 0 || deleting}
          >
            {deleting ? "Deleting…" : `Delete selected (${selectedIds.size})`}
          </button>
        </div>

        {filteredPosts.length === 0 ? (
          <p className="text-muted">No posts match your filters.</p>
        ) : (
          <ul className="post-list">
            {filteredPosts.map((post) => (
              <li key={post.id} className="post-item">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(post.id)}
                    onChange={() => toggleSelect(post.id)}
                  />
                </label>
                <div className="post-content">
                  <p className="post-text">{post.text || "(no text)"}</p>
                  <div className="post-meta">
                    <span>Risk: {post.riskScore}</span>
                    <span>Engagement: {post.engagementCount}</span>
                    <span>{new Date(post.postedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
