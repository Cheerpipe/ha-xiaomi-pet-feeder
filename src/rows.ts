/** The measures that a layout uses to say how high it is. */
import type { Element, FeederCardConfig } from "./config";

// `hui-grid-section`: rows of 56px with a gap of 8px.
const ROW = 56;
const ROW_GAP = 8;

export const HEADER = 56;
export const CONTROL = 42;
export const GAP = 12;
export const PADDING = 12;

export interface Space {
  config: FeederCardConfig;
  /** How many of these elements the card shows. */
  has: (...elements: Element[]) => number;
  /** Too narrow for the portions and the button side by side. */
  narrow: boolean;
  /** Heights of the controls: one row, or one each when it is narrow. */
  controls: number[];
}

/** Heights in pixels. */
export interface Height {
  height: number;
  /** If it can be smaller than its content asks for. */
  minHeight?: number;
}

/** Things one below the other, each with a gap above. */
export const stack = (heights: number[]): number =>
  heights.reduce((sum, height) => sum + height + GAP, 0);

export const rowsFor = (height: number): number =>
  Math.max(1, Math.ceil((height + ROW_GAP) / (ROW + ROW_GAP)));

export const rowsHeight = (rows: number): number =>
  rows * (ROW + ROW_GAP) - ROW_GAP;
