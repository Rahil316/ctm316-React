import { ContextualToken, contrastRatio } from "@/lib/color-system";
import { ContrastPill } from "./ContrastPill";

interface ColorTokenProps {
  data: ContextualToken;
  varKey: string;
  theme: "light" | "dark";
}

export function ColorToken({ data, varKey, theme }: ColorTokenProps) {
  const contrastWithBlack = contrastRatio(data.value, "#000000") || 0;
  const contrastWithWhite = contrastRatio(data.value, "#FFFFFF") || 0;
  const textColor = contrastWithBlack > contrastWithWhite ? "black" : "white";

  return (
    <div 
      className="color-token" 
      style={{ backgroundColor: data.value, color: textColor }}
      onClick={() => navigator.clipboard.writeText(data.value)}
    >
      <div className="token-info">
        <div className="hex-badge">{data.value}</div>
        <div className="var-name">{varKey}</div>
        <div className="ref-name">Ref: {data.valueRef}</div>
        <div className="token-footer">
          <ContrastPill 
            icon={theme === "light" ? "☀️" : "🌙"} 
            ratio={data.contrastRatio} 
            rating={data.contrastRating} 
            theme={theme} 
          />
          {data.isAdjusted && <span className="adjusted-badge">ADJUSTED</span>}
        </div>
      </div>
      <style jsx>{`
        .color-token {
          padding: 1.25rem;
          border-radius: 12px;
          min-height: 140px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid rgba(0,0,0,0.1);
        }
        .color-token:hover {
          transform: translateY(-4px);
        }
        .hex-badge {
          font-family: monospace;
          background: rgba(0,0,0,0.1);
          padding: 2px 6px;
          border-radius: 4px;
          width: fit-content;
          font-weight: 700;
          font-size: 0.75rem;
          margin-bottom: 0.5rem;
        }
        .var-name {
          font-weight: 700;
          font-size: 0.9rem;
        }
        .ref-name {
          font-size: 0.7rem;
          opacity: 0.7;
          margin-bottom: 0.75rem;
        }
        .token-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .adjusted-badge {
          background: #dc3545;
          color: white;
          font-size: 0.6rem;
          font-weight: 800;
          padding: 2px 4px;
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
}
