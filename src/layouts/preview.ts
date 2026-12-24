/** Shapes for the drawings of the layouts, like the native editors' images. */

/** Replaced by the color of the theme. */
export const INK = "INK";

/** The two tones of the native images. */
export const STRONG = 0.32;
export const SOFT = 0.12;

export const rect = (
  x: number,
  y: number,
  width: number,
  height: number,
  opacity: number,
  radius = Math.min(width, height) / 2,
) =>
  `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${INK}" fill-opacity="${opacity}"/>`;

export const arc = (path: string, opacity: number) =>
  `<path d="${path}" fill="none" stroke="${INK}" stroke-opacity="${opacity}" stroke-width="4" stroke-linecap="round"/>`;

export const tileHeader =
  rect(8, 8, 12, 12, STRONG) +
  rect(24, 9, 28, 4, STRONG) +
  rect(24, 16, 42, 3, SOFT);
