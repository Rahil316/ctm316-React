import { ProcessingResult, slugify, normalizeHex } from "./color-system";

export function flattenToCss(collection: any) {
  const { raw, con, backgrounds } = collection;
  const cssVars: { light: Record<string, string>; dark: Record<string, string> } = {
    light: {},
    dark: {},
  };

  // Raw colors
  Object.entries(raw).forEach(([group, weights]: [string, any]) => {
    Object.entries(weights).forEach(([weight, data]: [string, any]) => {
      const varName = `--${slugify(group)}-${slugify(weight)}`;
      const value = normalizeHex(data.value) || "#000000";
      cssVars.light[varName] = value;
      cssVars.dark[varName] = value;
    });
  });

  // Contextual tokens
  Object.entries(con).forEach(([theme, themeData]: [string, any]) => {
    Object.entries(themeData).forEach(([group, roles]: [string, any]) => {
      Object.entries(roles).forEach(([role, variations]: [string, any]) => {
        Object.entries(variations).forEach(([variation, data]: [string, any]) => {
          const ref = data.valueRef || "";
          const lastDash = ref.lastIndexOf("-");
          const refGroup = slugify(ref.substring(0, lastDash));
          const refWeight = slugify(ref.substring(lastDash + 1));
          const rawVarName = `--${refGroup}-${refWeight}`;
          cssVars[theme as "light" | "dark"][
            `--${slugify(group)}-${slugify(role)}-${slugify(variation)}`
          ] = `var(${rawVarName})`;
        });
      });
    });
  });

  cssVars.light["--bg-primary"] = normalizeHex(backgrounds.light) || "#FFFFFF";
  cssVars.dark["--bg-primary"] = normalizeHex(backgrounds.dark) || "#000000";

  return cssVars;
}

export function generateCss(cssVars: { light: Record<string, string>; dark: Record<string, string> }) {
  let css = `/* Color Tokens - Auto-generated */\n\n`;
  css += `:root {\n`;
  Object.entries(cssVars.light).forEach(([variable, value]) => {
    css += `  ${variable}: ${value};\n`;
  });
  css += `}\n\n`;

  css += `@media (prefers-color-scheme: dark) {\n  :root {\n`;
  Object.entries(cssVars.dark).forEach(([variable, value]) => {
    css += `    ${variable}: ${value};\n`;
  });
  css += `  }\n}\n\n`;

  css += `.dark {\n`;
  Object.entries(cssVars.dark).forEach(([variable, value]) => {
    css += `  ${variable}: ${value};\n`;
  });
  css += `}\n`;
  return css;
}

export function downloadFile(content: string, filename: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function flattenTokensForCsv(out: ProcessingResult) {
  const result: any[] = [];
  const themesData = out.ctx;

  (["light", "dark"] as const).forEach((theme) => {
    const groups = themesData[theme];
    if (!groups) return;

    for (const group in groups) {
      const roles = groups[group];
      if (!roles) continue;

      for (const role in roles) {
        const variations = roles[role];
        if (!variations) continue;

        for (const variation in variations) {
          const item = variations[variation];
          result.push({
            theme,
            group,
            role: item.roleName || role,
            variation,
            weight: item.weight || "",
            value: item.value || "",
            contrastRatio: item.contrastRatio || 0,
            contrastRating: item.contrastRating || "",
          });
        }
      }
    }
  });
  return result;
}

export function generateCSV(data: any[]) {
  if (data.length === 0) return "";
  const headers = Object.keys(data[0]);
  const rows = data.map((obj) => headers.map((header) => JSON.stringify(obj[header])).join(","));
  return [headers.join(","), ...rows].join("\n");
}
