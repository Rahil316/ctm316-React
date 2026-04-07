import React from "react";

interface ControlSectionProps {
  title: string;
  children: React.ReactNode;
  collapsed: boolean;
  onToggle: () => void;
}

export function ControlSection({ title, children, collapsed, onToggle }: ControlSectionProps) {
  return (
    <div className="control-section">
      <div className="control-section__header" onClick={onToggle}>
        <h4 className="control-section__title">{title}</h4>
        <span className={`toggle-icon ${collapsed ? "collapsed" : ""}`}>▼</span>
      </div>
      {!collapsed && <div className="control-section__content">{children}</div>}
      <style jsx>{`
        .control-section {
          background-color: var(--bg-panel);
          padding: 0.5rem;
          border-radius: 8px;
        }
        .control-section__header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          padding-bottom: 0.5rem;
        }
        .control-section__title {
          font-size: 0.9rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }
        .toggle-icon {
          font-size: 0.8rem;
          transition: transform 0.2s ease;
          color: var(--text-muted);
        }
        .toggle-icon.collapsed {
          transform: rotate(-90deg);
        }
        .control-section__content {
          padding-top: 0.5rem;
        }
      `}</style>
    </div>
  );
}
