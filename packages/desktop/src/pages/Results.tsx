import { useEffect, useState, useMemo } from "react";
import { fetchScan } from "../api/scrubed";
import { queueDeletions } from "../api/scrubed";
import type { Post } from "../api/scrubed";
import "./Results.css";

interface ResultsProps {
  scanId?: string | null;
}

export function Results({ scanId }: ResultsProps) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);

  const [keywordFilter, setKeywordFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [engagementMin, setEngagementMin] = useState<number | "">("");

  useEffect(() => {
    if (!scanId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchScan(scanId)
      .then((scan) => {
        if (!cancelled && scan?.posts) setPosts(scan.posts);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : "Failed to load results");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [scanId]);

  const filteredPosts = useMemo(() => {
    let result = [...posts];
    if (keywordFilter.trim()) {
      const kw = keywordFilter.toLowerCase().trim();
      const terms = kw.split(",").map((t) => t.trim()).filter(Boolean);
      if (terms.length > 0) {
        result = result.filter((p) =>
          terms.some((term) => p.text.toLowerCase().includes(term))
        );
      }
    }
    if (dateFrom) {
      const from = new Date(dateFrom).getTime();
      result = result.filter((p) => new Date(p.postedAt).getTime() >= from);
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime();
      result = result.filter((p) => new Date(p.postedAt).getTime() <= to);
    }
    if (engagementMin !== "" && typeof engagementMin === "number") {
      result = result.filter((p) => (p.engagementCount ?? 0) >= engagementMin);
    }
    return result;
  }, [posts, keywordFilter, dateFrom, dateTo, engagementMin]);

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
    if (selectedIds.size === 0) return;
    setDeleting(true);
    setError(null);
    try {
      const ok = await queueDeletions(Array.from(selectedIds));
      if (ok) {
        setPosts((prev) => prev.filter((p) => !selectedIds.has(p.id)));
        setSelectedIds(new Set());
      } else {
        setError("Failed to queue deletions.");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete");
    } finally {
      setDeleting(false);
    }
  };

  if (!scanId) {
    return (
      <div className="results">
        <h2>Scan results</h2>
        <p className="empty-state">Run a scan first to see results here.</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="results">
        <h2>Scan results</h2>
        <p className="loading">Loading results…</p>
      </div>
    );
  }

  return (
    <div className="results">
      <h2>Scan results</h2>
      <p className="subtitle">Preview posts flagged for deletion. Review and confirm before we remove anything.</p>

      {error && (
        <div className="error-banner">
          {error}
        </div>
      )}

      <div className="filters">
        <div className="filter-row">
          <label htmlFor="keywords">Keywords (comma-separated)</label>
          <input
            id="keywords"
            type="text"
            placeholder="e.g. politics, rant"
            value={keywordFilter}
            onChange={(e) => setKeywordFilter(e.target.value)}
          />
        </div>
        <div className="filter-row">
          <label htmlFor="date-from">From date</label>
          <input
            id="date-from"
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
          />
        </div>
        <div className="filter-row">
          <label htmlFor="date-to">To date</label>
          <input
            id="date-to"
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
          />
        </div>
        <div className="filter-row">
          <label htmlFor="engagement">Min engagement</label>
          <input
            id="engagement"
            type="number"
            min={0}
            placeholder="0"
            value={engagementMin}
            onChange={(e) => {
              const v = e.target.value;
              setEngagementMin(v === "" ? "" : parseInt(v, 10));
            }}
          />
        </div>
      </div>

      <div className="actions-bar">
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
          className="delete-btn"
          onClick={handleDeleteSelected}
          disabled={selectedIds.size === 0 || deleting}
        >
          {deleting ? "Deleting…" : `Delete selected (${selectedIds.size})`}
        </button>
      </div>

      <div className="post-list">
        {filteredPosts.length === 0 ? (
          <p className="empty-state">No posts match your filters.</p>
        ) : (
          filteredPosts.map((post) => (
            <div key={post.id} className="post-card">
              <label className="post-checkbox">
                <input
                  type="checkbox"
                  checked={selectedIds.has(post.id)}
                  onChange={() => toggleSelect(post.id)}
                />
              </label>
              <div className="post-content">
                <p className="post-text">{post.text || "(no text)"}</p>
                <div className="post-meta">
                  <span>Risk: {typeof post.riskScore === "number" ? post.riskScore.toFixed(1) : "—"}</span>
                  <span>Engagement: {post.engagementCount ?? 0}</span>
                  <span>Posted: {post.postedAt ? new Date(post.postedAt).toLocaleDateString() : "—"}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
