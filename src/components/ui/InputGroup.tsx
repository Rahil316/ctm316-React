interface InputGroupProps {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  type?: string;
}

export function InputGroup({ label, value, onChange, type = "text" }: InputGroupProps) {
  return (
    <div className="input-group">
      <label className="label">{label}</label>
      <input
        type={type}
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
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
        .input {
          width: 100%;
          height: 36px;
          padding: 0.5rem;
          border-radius: 6px;
          border: 1px solid var(--border-input);
          background-color: var(--bg-input);
          color: var(--text-primary);
          font-size: 0.9rem;
        }
        .input:focus {
          outline: none;
          border-color: var(--accent-primary);
          box-shadow: 0 0 0 2px rgba(93, 16, 209, 0.1);
        }
      `}</style>
    </div>
  );
}
