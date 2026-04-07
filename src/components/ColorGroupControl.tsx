import { ColorGroup } from "@/lib/color-system";
import { InputGroup } from "./ui/InputGroup";
import { ColorInput } from "./ui/ColorInput";

interface ColorGroupControlProps {
  group: ColorGroup;
  index: number;
  onUpdate: (index: number, updates: Partial<ColorGroup>) => void;
  onDelete: (index: number) => void;
}

export function ColorGroupControl({ group, index, onUpdate, onDelete }: ColorGroupControlProps) {
  return (
    <div className="color-group-control">
      <div className="color-group-header">
        <input
          className="header-editable-input"
          value={group.name}
          onChange={(e) => onUpdate(index, { name: e.target.value })}
        />
        <button className="delete-group-btn" onClick={() => onDelete(index)}>
          ×
        </button>
      </div>
      <InputGroup
        label="Short Name"
        value={group.shortName}
        onChange={(v) => onUpdate(index, { shortName: v })}
      />
      <ColorInput
        label="Color Value"
        value={group.value}
        onChange={(v) => onUpdate(index, { value: v })}
      />
      <style jsx>{`
        .color-group-control {
          padding: 1rem 0;
          border-top: 1px solid var(--border-light);
        }
        .color-group-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        .header-editable-input {
          background: transparent;
          border: 1px solid transparent;
          border-radius: 4px;
          font-size: 1rem;
          font-weight: 600;
          padding: 2px 4px;
          width: 100%;
          transition: all 0.2s ease;
        }
        .header-editable-input:hover {
          background: var(--bg-hover);
          border-color: var(--border-light);
        }
        .delete-group-btn {
          color: #dc3545;
          font-size: 1.5rem;
          background: none;
          border: none;
          cursor: pointer;
          opacity: 0.7;
        }
        .delete-group-btn:hover {
          opacity: 1;
        }
      `}</style>
    </div>
  );
}
