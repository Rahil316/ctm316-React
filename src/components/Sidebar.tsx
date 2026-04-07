"use client";

import React, { useState } from "react";
import { ColorScheme, ColorGroup, Role } from "@/lib/color-system";
import { ControlSection } from "./ui/ControlSection";
import { InputGroup } from "./ui/InputGroup";
import { ColorInput } from "./ui/ColorInput";
import { ColorGroupControl } from "./ColorGroupControl";
import { RoleControlGroup } from "./RoleControlGroup";

type SidebarProps = {
  colorScheme: ColorScheme;
  onUpdate: (updated: ColorScheme) => void;
};

export function Sidebar({ colorScheme, onUpdate }: SidebarProps) {
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleBasicChange = (field: keyof ColorScheme, value: any) => {
    onUpdate({ ...colorScheme, [field]: value });
  };

  const updateColorGroup = (index: number, updates: Partial<ColorGroup>) => {
    const updatedGroups = [...colorScheme.clrGroups];
    updatedGroups[index] = { ...updatedGroups[index], ...updates };
    onUpdate({ ...colorScheme, clrGroups: updatedGroups });
  };

  const addColorGroup = () => {
    const newGroup: ColorGroup = {
      name: `color${colorScheme.clrGroups.length + 1}`,
      shortName: `C${colorScheme.clrGroups.length + 1}`,
      value: "000000",
    };
    onUpdate({ ...colorScheme, clrGroups: [newGroup, ...colorScheme.clrGroups] });
  };

  const deleteColorGroup = (index: number) => {
    const updatedGroups = colorScheme.clrGroups.filter((_, i) => i !== index);
    onUpdate({ ...colorScheme, clrGroups: updatedGroups });
  };

  const updateRole = (key: string, updates: Partial<Role>) => {
    const updatedRoles = { ...colorScheme.roles };
    updatedRoles[key] = { ...updatedRoles[key], ...updates };
    onUpdate({ ...colorScheme, roles: updatedRoles });
  };

  const addRole = () => {
    const roleId = `role${Object.keys(colorScheme.roles).length + 1}`;
    onUpdate({
      ...colorScheme,
      roles: {
        ...colorScheme.roles,
        [roleId]: { name: "New Role", shortName: "nr", minContrast: 4.5, gaps: 2 },
      },
    });
  };

  const deleteRole = (key: string) => {
    const { [key]: _, ...updatedRoles } = colorScheme.roles;
    onUpdate({ ...colorScheme, roles: updatedRoles });
  };

  return (
    <aside className="sidebar-content">
      <ControlSection
        title="Basic Settings"
        collapsed={collapsedSections["basic"]}
        onToggle={() => toggleSection("basic")}
      >
        <InputGroup
          label="System Name"
          value={colorScheme.name}
          onChange={(v) => handleBasicChange("name", v)}
        />
        <InputGroup
          label="Weight Count"
          type="number"
          value={colorScheme.weightCount}
          onChange={(v) => handleBasicChange("weightCount", parseInt(v))}
        />
        <div className="grid grid-cols-2 gap-4">
          <ColorInput
            label="Light BG"
            value={colorScheme.lightBg}
            onChange={(v) => handleBasicChange("lightBg", v)}
          />
          <ColorInput
            label="Dark BG"
            value={colorScheme.darkBg}
            onChange={(v) => handleBasicChange("darkBg", v)}
          />
        </div>
      </ControlSection>

      <ControlSection
        title="Color Groups"
        collapsed={collapsedSections["colors"]}
        onToggle={() => toggleSection("colors")}
      >
        <button className="add-color-group-btn" onClick={addColorGroup}>
          + Add Group
        </button>
        {colorScheme.clrGroups.map((group, index) => (
          <ColorGroupControl
            key={index}
            group={group}
            index={index}
            onUpdate={updateColorGroup}
            onDelete={deleteColorGroup}
          />
        ))}
      </ControlSection>

      <ControlSection
        title="Roles Configuration"
        collapsed={collapsedSections["roles"]}
        onToggle={() => toggleSection("roles")}
      >
        <button className="add-color-group-btn" onClick={addRole}>
          + Add Role
        </button>
        {Object.entries(colorScheme.roles).map(([key, role]) => (
          <RoleControlGroup
            key={key}
            role={role}
            roleId={key}
            onUpdate={updateRole}
            onDelete={deleteRole}
          />
        ))}
      </ControlSection>

      <style jsx>{`
        .sidebar-content {
          display: flex;
          flex-direction: column;
          background-color: var(--bg-sidebar);
          border-radius: 16px;
          padding: 1rem;
          overflow-y: auto;
          gap: 1rem;
          height: 100%;
          border: 1px solid var(--border-light);
        }
        .add-color-group-btn {
          width: 100%;
          padding: 0.5rem;
          margin-bottom: 1rem;
          background-color: transparent;
          color: var(--accent-primary);
          border: 2px dashed var(--accent-primary);
          border-radius: 6px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .add-color-group-btn:hover {
          background-color: var(--accent-primary);
          color: white;
        }
        .grid {
          display: grid;
        }
        .grid-cols-2 {
          grid-template-columns: 1fr 1fr;
        }
        .gap-4 {
          gap: 1rem;
        }
      `}</style>
    </aside>
  );
}
