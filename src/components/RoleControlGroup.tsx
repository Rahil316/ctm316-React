import { Role } from "@/lib/color-system";
import { InputGroup } from "./ui/InputGroup";

interface RoleControlGroupProps {
  role: Role;
  roleId: string;
  onUpdate: (key: string, updates: Partial<Role>) => void;
  onDelete: (key: string) => void;
}

export function RoleControlGroup({ role, roleId, onUpdate, onDelete }: RoleControlGroupProps) {
  return (
    <div className="role-control-group">
      <div className="role-control-header">
        <input
          className="header-editable-input"
          value={role.name}
          onChange={(e) => onUpdate(roleId, { name: e.target.value })}
        />
        <button className="delete-group-btn" onClick={() => onDelete(roleId)}>
          ×
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <InputGroup
          label="Min Contrast"
          type="number"
          value={role.minContrast}
          onChange={(v) => onUpdate(roleId, { minContrast: parseFloat(v) })}
        />
        <InputGroup
          label="Gaps"
          type="number"
          value={role.gaps}
          onChange={(v) => onUpdate(roleId, { gaps: parseInt(v) })}
        />
      </div>
      <InputGroup
        label="Short Name"
        value={role.shortName}
        onChange={(v) => onUpdate(roleId, { shortName: v })}
      />
      <style jsx>{`
        .role-control-group {
          padding: 1rem 0;
          border-top: 1px solid var(--border-light);
        }
        .role-control-header {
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
        .grid {
          display: grid;
        }
        .grid-cols-2 {
          grid-template-columns: 1fr 1fr;
        }
        .gap-2 {
          gap: 0.5rem;
        }
      `}</style>
    </div>
  );
}
