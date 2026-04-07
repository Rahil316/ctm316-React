import { ProcessingResult } from "@/lib/color-system";
import { ColorSwatch } from "./ui/ColorSwatch";

interface RawPanelProps {
  result: ProcessingResult;
}

export function RawPanel({ result }: RawPanelProps) {
  return (
    <div className="tab-panel animate-in">
      {Object.entries(result.raw).map(([groupName, weights]) => (
        <div key={groupName} className="color-group">
          <h3 className="color-group__title">{groupName}</h3>
          <div className="swatches-grid">
            {Object.entries(weights).map(([weight, data]) => (
              <ColorSwatch key={weight} data={data} weight={weight} />
            ))}
          </div>
        </div>
      ))}
      <style jsx>{`
        .color-group {
          margin-bottom: 3rem;
        }
        .color-group__title {
          font-size: 1.5rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 1.5rem;
          color: var(--text-secondary);
        }
        .swatches-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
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
