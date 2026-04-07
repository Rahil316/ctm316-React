import { RawColor, contrastRatio } from "@/lib/color-system";
import { ContrastPill } from "./ContrastPill";

interface ColorSwatchProps {
  data: RawColor;
  weight: string;
}

export function ColorSwatch({ data, weight }: ColorSwatchProps) {
  const contrastWithBlack = contrastRatio(data.value, "#000000") || 0;
  const contrastWithWhite = contrastRatio(data.value, "#FFFFFF") || 0;
  const textColor = contrastWithBlack > contrastWithWhite ? "black" : "white";

  return (
    <div 
      className="color-swatch" 
      style={{ backgroundColor: data.value, color: textColor }}
      data-tooltip="Click to copy Hex"
      onClick={() => navigator.clipboard.writeText(data.value)}
    >
      <div className="swatch-info">
        <div className="hex-badge">{data.value}</div>
        <div className="weight-info">{data.tknName}</div>
        <div className="contrast-row">
          <ContrastPill icon="☀️" ratio={data.contrast.light.ratio} rating={data.contrast.light.rating} theme="light" />
          <ContrastPill icon="🌙" ratio={data.contrast.dark.ratio} rating={data.contrast.dark.rating} theme="dark" />
        </div>
      </div>
      <style jsx>{`
        .color-swatch {
          padding: 1.5rem;
          border-radius: 12px;
          min-height: 140px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border: 1px solid rgba(0,0,0,0.1);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .color-swatch:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 16px rgba(0,0,0,0.1);
        }
        .hex-badge {
          font-family: monospace;
          background: rgba(0,0,0,0.1);
          padding: 2px 6px;
          border-radius: 4px;
          width: fit-content;
          font-weight: 700;
          font-size: 0.8rem;
          margin-bottom: 0.5rem;
        }
        .weight-info {
          font-weight: 700;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }
        .contrast-row {
          display: flex;
          gap: 0.5rem;
        }
      `}</style>
    </div>
  );
}
