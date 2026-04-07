// COLOR SYSTEM UTILS & GENERATOR

export type ColorGroup = {
  name: string;
  shortName: string;
  value: string;
};

export type Role = {
  name: string;
  shortName: string;
  minContrast: number;
  gaps: number;
};

export type Variation = {
  name: string;
  code: string;
};

export type ColorScheme = {
  name: string;
  clrGroups: ColorGroup[];
  roles: Record<string, Role>;
  variations: Record<string, Variation>;
  weightCount: number;
  lightBg: string;
  darkBg: string;
};

export type ContrastData = {
  ratio: number;
  rating: string;
};

export type RawColor = {
  value: string;
  tknName: string;
  shortName: string;
  contrast: {
    light: ContrastData;
    dark: ContrastData;
  };
};

export type ContextualToken = {
  value: string;
  contrastRatio: number;
  contrastRating: string;
  valueRef: string;
  tknRole: string;
  roleName: string;
  tknClGroup: string;
  weight: number;
  variationOffset: number;
  isAdjusted: boolean;
};

export type ProcessingResult = {
  raw: Record<string, Record<number, RawColor>>;
  ctx: {
    light: Record<string, Record<string, Record<string, ContextualToken>>>;
    dark: Record<string, Record<string, Record<string, ContextualToken>>>;
  };
  errors: {
    critical: any[];
    warnings: any[];
    notices: any[];
  };
  backgrounds: {
    light: string;
    dark: string;
  };
  metadata: {
    groups: number;
    weights: number;
    roles: number;
    themes: number;
  };
};

// --- UTILS ---

export function validHex(hex: string): boolean {
  if (typeof hex !== "string") return false;
  return /^#?([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(hex.trim());
}

export function normalizeHex(hex: string): string | null {
  if (!validHex(hex)) return null;
  let h = hex.trim().replace(/^#/, "");
  if (h.length === 3) {
    h = h
      .split("")
      .map((c: string) => c + c)
      .join("");
  }
  return "#" + h.toUpperCase();
}

export function hexToRgb(hex: string): [number, number, number] | null {
  const nhex = normalizeHex(hex);
  if (!nhex) return null;
  const h = nhex.replace(/^#/, "");
  const bigint = parseInt(h, 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

export function rgbToHsl(r: number, g: number, b: number): [number, number, number] | null {
  r /= 255;
  g /= 255;
  b /= 255;
  let max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  let h = 0,
    s = 0,
    l = (max + min) / 2;
  if (max === min) {
    h = s = 0;
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h = h * 60;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}

export function hexToHsl(hex: string): [number, number, number] | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  return rgbToHsl(...rgb);
}

export function relLum(hex: string): number | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  const [r, g, b] = rgb.map((v: number) => {
    const x = v / 255;
    return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(hex1: string, hex2: string): number | null {
  const n1 = normalizeHex(hex1);
  const n2 = normalizeHex(hex2);
  if (!n1 || !n2) return null;
  const lum1 = relLum(n1);
  const lum2 = relLum(n2);
  if (lum1 === null || lum2 === null) return null;
  const high = Math.max(lum1, lum2);
  const low = Math.min(lum1, lum2);
  return Number(((high + 0.05) / (low + 0.05)).toFixed(2));
}

export function contrastRating(hex1: string, hex2: string): string {
  const ratio = contrastRatio(hex1, hex2);
  if (ratio === null) return "Fail";
  if (ratio < 3) return "Fail";
  if (ratio < 4.5) return "AA Large";
  if (ratio < 7) return "AA";
  return "AAA";
}

export function hslToRgb(h: number, s: number, l: number): [number, number, number] | null {
  s /= 100;
  l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0,
    g = 0,
    b = 0;
  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

export function rgbToHex(r: number, g: number, b: number): string {
  const hex = ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
  return "#" + hex;
}

export function hslToHex(h: number, s: number, l: number): string | null {
  const rgb = hslToRgb(h, s, l);
  if (!rgb) return null;
  return rgbToHex(...rgb);
}

export function colorStepsMaker(hexIn: string, weights: number[]): string[] {
  const hsl = hexToHsl(hexIn);
  if (!hsl) return Array(weights.length).fill("#000000");
  const [hue, satu] = hsl;
  const len = weights.length;

  const minL = 0;
  const maxL = 1;
  const minV = Math.log(minL + 0.05);
  const maxV = Math.log(maxL + 0.05);
  const step = (maxV - minV) / (len + 1);

  const output: string[] = [];

  for (let i = 1; i <= len; i++) {
    const targetV = minV + step * i;
    const targetLum = Math.exp(targetV) - 0.05;

    let low = 0;
    let high = 100;
    let closestL = 50;

    for (let j = 0; j < 30; j++) {
      let mid = (low + high) / 2;
      let midHex = hslToHex(hue, satu, mid) || "#000000";
      let midLum = relLum(midHex) || 0;

      closestL = mid;
      if (Math.abs(midLum - targetLum) < 0.0001) break;
      if (midLum < targetLum) low = mid;
      else high = mid;
    }
    output.push(hslToHex(hue, satu, closestL) || "#000000");
  }

  return output;
}

export function slugify(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// --- GENERATOR ---

export function variableMaker(clrSys: ColorScheme): ProcessingResult {
  const clrGroups = clrSys.clrGroups;
  const clrRoles = clrSys.roles;
  const clrWeights = Array.from({ length: clrSys.weightCount }, (_, i) => i + 1);

  const lightBg = normalizeHex(clrSys.lightBg) || "#FFFFFF";
  const darkBg = normalizeHex(clrSys.darkBg) || "#000000";

  const rawVarObj: Record<string, Record<number, RawColor>> = {};
  const conVarObj = {
    light: {} as Record<string, Record<string, Record<string, ContextualToken>>>,
    dark: {} as Record<string, Record<string, Record<string, ContextualToken>>>,
  };

  const weightCount = clrWeights.length;
  const errors = { critical: [] as any[], warnings: [] as any[], notices: [] as any[] };

  // RAW COLORS
  for (const group of clrGroups) {
    const groupName = group.name;
    const seed = normalizeHex(group.value) || "#000000";
    const colorVars = colorStepsMaker(seed, clrWeights).reverse();

    const rawGroupObj: Record<number, RawColor> = {};
    rawVarObj[groupName] = rawGroupObj;

    for (let wIdx = 0; wIdx < weightCount; wIdx++) {
      const weight = clrWeights[wIdx];
      const value = normalizeHex(colorVars[wIdx]) || seed;
      const lContrast = contrastRatio(value, lightBg) || 0;
      const dContrast = contrastRatio(value, darkBg) || 0;

      rawGroupObj[weight] = {
        value,
        tknName: `${groupName}-${weight}`,
        shortName: `${group.shortName}-${weight}`,
        contrast: {
          light: { ratio: lContrast, rating: contrastRating(value, lightBg) },
          dark: { ratio: dContrast, rating: contrastRating(value, darkBg) },
        },
      };
    }
  }

  // CONTEXTUAL TOKENS
  const themes = [
    { name: "light" as const, bg: lightBg },
    { name: "dark" as const, bg: darkBg },
  ];

  for (const theme of themes) {
    const themeName = theme.name;
    const conTheme = conVarObj[themeName];

    for (const clr of clrGroups) {
      const clrName = clr.name;
      const conGroup: Record<string, Record<string, ContextualToken>> = {};
      conTheme[clrName] = conGroup;

      for (const [roleName, role] of Object.entries(clrRoles)) {
        const gap = role.gaps;
        const minC = role.minContrast;
        const conRole: Record<string, ContextualToken> = {};
        conGroup[roleName] = conRole;

        let baseIdx = -1;
        const highestWeight = clrWeights[weightCount - 1];
        const lowestWeight = clrWeights[0];
        const cEnd = rawVarObj[clrName][highestWeight].contrast[themeName].ratio;
        const cStart = rawVarObj[clrName][lowestWeight].contrast[themeName].ratio;
        const contrastGrowthDir = cEnd > cStart ? 1 : -1;

        if (themeName === "dark") {
          for (let i = weightCount - 1; i >= 0; i--) {
            if (rawVarObj[clrName][clrWeights[i]].contrast[themeName].ratio >= minC) {
              baseIdx = i;
              break;
            }
          }
        } else {
          for (let i = 0; i < weightCount; i++) {
            if (rawVarObj[clrName][clrWeights[i]].contrast[themeName].ratio >= minC) {
              baseIdx = i;
              break;
            }
          }
        }

        if (baseIdx === -1) {
          let bestIdx = -1;
          let maxContrast = -1;
          for (let i = 0; i < weightCount; i++) {
            const c = rawVarObj[clrName][clrWeights[i]].contrast[themeName].ratio;
            if (c > maxContrast) {
              bestIdx = i;
              maxContrast = c;
            }
          }
          baseIdx = bestIdx === -1 ? (weightCount >> 1) : bestIdx;
          errors.critical.push({
            color: clrName,
            role: roleName,
            theme: themeName,
            error: `Cannot meet contrast ${minC}. Closest: ${maxContrast.toFixed(2)}`,
          });
        }

        const maxOffset = 2 * gap;
        if (baseIdx < maxOffset) baseIdx = maxOffset;
        if (baseIdx > weightCount - 1 - maxOffset) baseIdx = weightCount - 1 - maxOffset;

        const variations = [
          { key: "weakest", offset: -2 * gap },
          { key: "weak", offset: -gap },
          { key: "base", offset: 0 },
          { key: "strong", offset: gap },
          { key: "stronger", offset: 2 * gap },
        ];

        for (const { key, offset } of variations) {
          let idx = baseIdx + offset * contrastGrowthDir;
          let adjusted = false;
          if (idx < 0) {
            idx = 0;
            adjusted = true;
          } else if (idx >= weightCount) {
            idx = weightCount - 1;
            adjusted = true;
          }

          const weight = clrWeights[idx];
          const data = rawVarObj[clrName][weight];

          conRole[key] = {
            value: data.value,
            contrastRatio: data.contrast[themeName].ratio,
            contrastRating: data.contrast[themeName].rating,
            valueRef: data.tknName,
            tknRole: roleName,
            roleName: role.name,
            tknClGroup: clrName,
            weight,
            variationOffset: offset,
            isAdjusted: adjusted,
          };

          if (adjusted) {
            errors.warnings.push({
              color: clrName,
              role: roleName,
              variation: key,
              theme: themeName,
              warning: `Variation '${key}' clamped`,
            });
          }
        }
      }
    }
  }

  return {
    raw: rawVarObj,
    ctx: conVarObj,
    errors,
    backgrounds: { light: lightBg, dark: darkBg },
    metadata: {
      groups: clrGroups.length,
      weights: weightCount,
      roles: Object.keys(clrRoles).length,
      themes: 2,
    },
  };
}

export const defaultColorScheme: ColorScheme = {
  name: "R316 Color Token System",
  clrGroups: [
    { name: "primary", shortName: "Pr", value: "5d10d1" },
    { name: "secondary", shortName: "Sc", value: "904AAA" },
    { name: "tertiary", shortName: "Te", value: "7E8088" },
    { name: "black", shortName: "Bk", value: "1C2230" },
    { name: "gray", shortName: "Gr", value: "87899D" },
    { name: "success", shortName: "Su", value: "47B872" },
    { name: "danger", shortName: "Dg", value: "ED3E3E" },
    { name: "warning", shortName: "Wg", value: "F2AA30" },
    { name: "info", shortName: "In", value: "206BB0" },
  ],
  roles: {
    text: { name: "Text", shortName: "tx", minContrast: 5, gaps: 3 },
    layer: { name: "Layer", shortName: "ly", minContrast: 0, gaps: 1 },
    stroke: { name: "Stroke", shortName: "st", minContrast: 1, gaps: 1 },
    fill: { name: "Fill", shortName: "fi", minContrast: 4, gaps: 2 },
  },
  variations: {
    weakest: { name: "Weakest", code: "1" },
    weak: { name: "Weak", code: "2" },
    base: { name: "Base", code: "3" },
    strong: { name: "Strong", code: "4" },
    stronger: { name: "Stronger", code: "5" },
  },
  weightCount: 23,
  lightBg: "FFFFFF",
  darkBg: "000000",
};
