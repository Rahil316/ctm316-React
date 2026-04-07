import { ProcessingResult } from "@/lib/color-system";
import { ColorToken } from "./ui/ColorToken";

interface ThemePanelProps {
  result: ProcessingResult;
  theme: "light" | "dark";
}

export function ThemePanel({ result, theme }: ThemePanelProps) {
  const themeData = result.ctx[theme];
  
  return (
    <div className={`tab-panel animate-in theme-${theme}`}>
      <h2 className="theme-title">{theme === "light" ? "☀️ Light Theme" : "🌙 Dark Theme"}</h2>
      {Object.entries(themeData).map(([groupName, roles]) => (
        <div key={groupName} className={`contextual-group ${theme === "dark" ? "dark-theme" : ""}`}>
          <h3 className="group-title">{groupName}</h3>
          {Object.entries(roles).map(([roleName, variations]) => (
            <div key={roleName} className="role-subgroup">
              <h4 className="role-title">{roleName}</h4>
              <div className="variations-grid">
                {Object.entries(variations).map(([varKey, data]) => (
                  <ColorToken key={varKey} data={data} varKey={varKey} theme={theme} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ))}
      <style jsx>{`
        .theme-title {
          font-size: 1.75rem;
          font-weight: 800;
          margin-bottom: 2rem;
        }
        .contextual-group {
          padding: 2rem;
          border-radius: 12px;
          border: 1px solid var(--border-light);
          margin-bottom: 2rem;
          background-color: var(--bg-panel);
        }
        .contextual-group.dark-theme {
          background-color: #02101b;
          border-color: #000;
        }
        .group-title {
          font-size: 1.25rem;
          font-weight: 800;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
        }
        .role-subgroup {
          margin-bottom: 2rem;
        }
        .role-title {
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--text-muted);
        }
        .variations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 1rem;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-in {
          animation: fadeIn 0.4s ease forwards;
        }
      `}</style>
    </div>
  );
}
