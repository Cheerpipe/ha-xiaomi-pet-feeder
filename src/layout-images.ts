/** Previews of the layouts, drawn like the images of the native editors. */
import type { Layout } from "./config";

const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  opacity: number,
  radius = Math.min(width, height) / 2,
) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="INK" fill-opacity="${opacity}"/>`;

const header =
  rect(8, 8, 12, 12, 0.32) +
  rect(24, 9, 28, 4, 0.32) +
  rect(24, 16, 42, 3, 0.12);

const arc = (sweep: string, opacity: number) =>
  `<path d="${sweep}" fill="none" stroke="INK" stroke-opacity="${opacity}" stroke-width="4" stroke-linecap="round"/>`;

const bars = [6, 12, 3, 18, 9, 14, 5, 10];

const DRAWINGS: Record<Layout, string> = {
  tile: header + rect(8, 42, 37, 10, 0.12, 3) + rect(49, 42, 37, 10, 0.32, 3),
  overview:
    header +
    [8, 36, 64].map((x) => rect(x, 25, 18, 5, 0.32)).join("") +
    [8, 27.5, 47, 66.5].map((x) => rect(x, 35, 17.5, 8, 0.12, 2)).join("") +
    rect(8, 46, 78, 8, 0.32, 3),
  dial:
    arc("M34.3 38.7 A18 18 0 1 1 59.7 38.7", 0.12) +
    arc("M34.3 38.7 A18 18 0 0 1 47 8", 0.32) +
    rect(39, 23, 16, 6, 0.32) +
    rect(8, 46, 78, 8, 0.32, 3),
  graph:
    rect(8, 8, 26, 5, 0.32) +
    bars
      .map((height, i) => rect(8 + i * 10, 40 - height, 8, height, 0.32, 1.5))
      .join("") +
    rect(8, 46, 37, 8, 0.12, 3) +
    rect(49, 46, 37, 8, 0.32, 3),
  day:
    rect(8, 8, 26, 5, 0.32) +
    rect(8, 17, 78, 4, 0.12) +
    rect(8, 17, 52, 4, 0.32) +
    [27, 36, 45]
      .map(
        (y, i) =>
          rect(8, y, 6, 6, i ? 0.32 : 0.12) +
          rect(18, y + 1.5, 34, 3, 0.12) +
          rect(72, y + 1.5, 14, 3, 0.12),
      )
      .join(""),
};

const draw = (layout: Layout, dark: boolean): string => {
  const [paper, ink, border] = dark
    ? ["#1C1C1C", "white", 0.24]
    : ["white", "black", 0.12];
  const drawing = DRAWINGS[layout]
    .replaceAll("INK", ink)
    // The native dark images double the light ones' opacities.
    .replace(/opacity="0\.(\d+)"/g, (_, digits) =>
      dark
        ? `opacity="${digits === "12" ? 0.24 : 0.48}"`
        : `opacity="0.${digits}"`,
    );
  return `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="94" height="60" viewBox="0 0 94 60" fill="none">` +
      `<rect width="94" height="60" rx="8" fill="${paper}"/>` +
      `<rect x="0.5" y="0.5" width="93" height="59" rx="7.5" stroke="${ink}" stroke-opacity="${border}"/>` +
      `${drawing}</svg>`,
  )}`;
};

export const layoutImage = (layout: Layout) => ({
  src: draw(layout, false),
  src_dark: draw(layout, true),
});
