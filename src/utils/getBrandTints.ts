import { CSSProperties } from "react";

const hexToHsl = (hex: string): [number, number, number] => {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;

  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;

  let h = 0;
  let s = 0;

  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case r:
        h = ((g - b) / d) % 6;
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
    }
    h *= 60;
    if (h < 0) h += 360;
  }

  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
};

const hsl = (h: number, s: number, l: number) =>
  `hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;

export const getBrandTints = (hex?: string) => {
  if (!hex) {
    return {
      "--brand-color": "var(--brand-color)",
      "--brand-light": "var(--brand-light)",
      "--brand-lightest": "var(--brand-lightest)",
    } as CSSProperties;
  }
  
  const [h, s] = hexToHsl(hex);
  return {
    "--brand-color": hex,
    "--brand-light": hsl((h - 3 + 360) % 360, Math.min(s + 27, 100), 90),
    "--brand-lightest": hsl((h - 10 + 360) % 360, 100, 98),
  } as CSSProperties;
};
