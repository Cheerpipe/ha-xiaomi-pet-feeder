/** The drawings of the layouts as images, for the native image picker. */
import type { Layout } from "./config";
import { LAYOUT } from "./layouts";
import { INK, SOFT } from "./layouts/preview";

const draw = (layout: Layout, dark: boolean): string => {
  const [paper, ink, border] = dark
    ? ["#1C1C1C", "white", 0.24]
    : ["white", "black", 0.12];
  const drawing = LAYOUT[layout].preview
    .replaceAll(INK, ink)
    // The native dark images have stronger tones than the light ones.
    .replace(/opacity="([\d.]+)"/g, (match, opacity) =>
      dark ? `opacity="${Number(opacity) === SOFT ? 0.24 : 0.48}"` : match,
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
