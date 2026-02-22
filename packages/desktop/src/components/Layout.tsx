import { ReactNode } from "react";
import "./Layout.css";

export type TabId = "dashboard" | "scan" | "results" | "settings";

interface LayoutProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  children: ReactNode;
}

export function Layout({ activeTab, onTabChange, children }: LayoutProps) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="logo">Scrubed</h1>
          <p className="tagline">Clean your digital footprint</p>
        </div>
        <nav className="sidebar-nav">
          <button
            className={`nav-item ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => onTabChange("dashboard")}
            type="button"
          >
            Dashboard
          </button>
          <button
            className={`nav-item ${activeTab === "scan" ? "active" : ""}`}
            onClick={() => onTabChange("scan")}
            type="button"
          >
            Scan
          </button>
          <button
            className={`nav-item ${activeTab === "results" ? "active" : ""}`}
            onClick={() => onTabChange("results")}
            type="button"
          >
            Results
          </button>
          <button
            className={`nav-item ${activeTab === "settings" ? "active" : ""}`}
            onClick={() => onTabChange("settings")}
            type="button"
          >
            Settings
          </button>
        </nav>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
