import React from "react";

interface HeaderProps {
  systemName: string;
  isSidebarVisible: boolean;
  onToggleSidebar: () => void;
  onExportCss: () => void;
  onExportCsv: () => void;
  onExportConfig: () => void;
  onImportConfig: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Header({
  systemName,
  isSidebarVisible,
  onToggleSidebar,
  onExportCss,
  onExportCsv,
  onExportConfig,
  onImportConfig,
}: HeaderProps) {
  return (
    <header className="header">
      <div className="left-group">
        <button 
          className="toggle-sidebar-btn" 
          onClick={onToggleSidebar}
          aria-label="Toggle Sidebar"
        >
          {isSidebarVisible ? "✕" : "☰"}
        </button>
        <h1 className="app-title">{systemName}</h1>
      </div>
      <div className="right-group">
        <button onClick={onExportCss} className="btn btn--secondary">Export CSS</button>
        <button onClick={onExportCsv} className="btn btn--secondary">Export CSV</button>
        <button onClick={onExportConfig} className="btn btn--primary">Export Config</button>
        <label className="btn btn--secondary">
          Import Config
          <input type="file" className="hidden" accept=".json" onChange={onImportConfig} />
        </label>
      </div>

      <style jsx>{`
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background-color: var(--bg-panel);
          padding: 1.25rem 2rem;
          border-radius: 16px;
          border: 1px solid var(--border-light);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .left-group {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .toggle-sidebar-btn {
          background: var(--bg-hover);
          border: 1px solid var(--border-light);
          width: 38px;
          height: 38px;
          border-radius: 8px;
          cursor: pointer;
          font-size: 1.1rem;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }
        .toggle-sidebar-btn:hover {
          background-color: var(--border-light);
          transform: scale(1.05);
        }
        .app-title {
          font-size: 1.25rem;
          font-weight: 800;
          margin: 0;
          color: var(--accent-primary);
        }
        .right-group {
          display: flex;
          gap: 0.75rem;
        }
        .btn {
          padding: 0.6rem 1.2rem;
          border-radius: 8px;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid transparent;
        }
        .btn--primary {
          background-color: var(--accent-primary);
          color: white;
        }
        .btn--primary:hover {
          background-color: var(--accent-secondary);
          transform: translateY(-1px);
        }
        .btn--secondary {
          background-color: var(--bg-main);
          border-color: var(--border-light);
          color: var(--text-primary);
        }
        .btn--secondary:hover {
          background-color: var(--bg-hover);
          transform: translateY(-1px);
        }
        .hidden {
          display: none;
        }
      `}</style>
    </header>
  );
}
