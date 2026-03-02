import { ReactNode } from "react";
import { BarChart3, Search, Settings, Trash2 } from "lucide-react";

export type TabId = "dashboard" | "scan" | "results" | "settings";

interface LayoutProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
  children: ReactNode;
}

const TABS: { id: TabId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "scan", label: "Scan", icon: Search },
  { id: "results", label: "Results", icon: Trash2 },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Layout({ activeTab, onTabChange, children }: LayoutProps) {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h1 className="logo">Scrubed</h1>
          <p className="tagline">Clean your digital footprint</p>
        </div>
        <nav className="sidebar-nav">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`nav-item ${activeTab === id ? "active" : ""}`}
              onClick={() => onTabChange(id)}
            >
              <Icon size={20} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  );
}
