interface ColorInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
}

export function ColorInput({ label, value, onChange }: ColorInputProps) {
  const hexValue = value.startsWith("#") ? value : `#${value}`;
  
  return (
    <div className="input-group">
      <label className="label">{label}</label>
      <div className="color-wrapper">
        <input
          type="color"
          className="picker"
          value={hexValue}
          onChange={(e) => onChange(e.target.value.replace("#", ""))}
        />
        <input
          type="text"
          className="text-input"
          value={value.replace("#", "")}
          onChange={(e) => onChange(e.target.value.replace("#", ""))}
          placeholder="RRGGBB"
        />
      </div>
      <style jsx>{`
        .input-group {
          margin-bottom: 1rem;
        }
        .label {
          display: block;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-muted);
          margin-bottom: 0.25rem;
          text-transform: uppercase;
        }
        .color-wrapper {
          display: flex;
          gap: 0.5rem;
        }
        .picker {
          width: 36px;
          height: 36px;
          border: none;
          padding: 0;
          background: none;
          cursor: pointer;
          border-radius: 4px;
          overflow: hidden;
        }
        .picker::-webkit-color-swatch-wrapper {
          padding: 0;
        }
        .picker::-webkit-color-swatch {
          border: 1px solid var(--border-input);
          border-radius: 4px;
        }
        .text-input {
          flex: 1;
          height: 36px;
          padding: 0.5rem;
          border-radius: 6px;
          border: 1px solid var(--border-input);
          background-color: var(--bg-input);
          color: var(--text-primary);
          font-size: 0.9rem;
          text-transform: uppercase;
        }
        .text-input:focus {
          outline: none;
          border-color: var(--accent-primary);
        }
      `}</style>
    </div>
  );
}
