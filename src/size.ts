/** How many rows of a sections view the card needs. */
import {
  isShown,
  layoutOf,
  portionsControlOf,
  type Element,
  type FeederCardConfig,
} from "./config";
import type { LovelaceGridOptions } from "./ha/types";

// `hui-grid-section`: rows of 56px with a gap of 8px.
const ROW = 56;
const ROW_GAP = 8;
/** Below these columns the portions and the button don't fit side by side. */
const WIDE_COLUMNS = 9;

const HEADER = 56;
const CONTROL = 42;
const GAP = 12;
const PADDING = 12;
const DAY_ENTRY = 28;

const rowsFor = (height: number): number =>
  Math.max(1, Math.ceil((height + ROW_GAP) / (ROW + ROW_GAP)));

const stack = (heights: number[]): number =>
  heights.reduce((sum, height) => sum + height + GAP, 0);

/** Height in pixels of a number of rows. */
export const rowsHeight = (rows: number): number =>
  rows * (ROW + ROW_GAP) - ROW_GAP;

export const gridOptions = (config: FeederCardConfig): LovelaceGridOptions => {
  const has = (...elements: Element[]) =>
    elements.filter((element) => isShown(config, element)).length;
  const columns = config.grid_options?.columns;
  const narrow = typeof columns === "number" && columns < WIDE_COLUMNS;
  const controls = has("portions", "feed");
  const sideBySide = controls ? [CONTROL] : [];
  const controlRows = narrow
    ? new Array<number>(controls).fill(CONTROL)
    : sideBySide;

  let height: number;
  let minHeight: number | undefined;
  switch (layoutOf(config)) {
    case "tile":
      height =
        (has("icon", "name", "state", "bowl", "eaten", "progress", "next")
          ? HEADER
          : PADDING) + stack(controlRows);
      break;
    case "overview": {
      const metrics = has("bowl", "eaten", "progress");
      const label = portionsControlOf(config) === "buttons" ? 0 : 20;
      height =
        (has("icon", "name", "state", "next") ? HEADER : PADDING) +
        stack([
          ...(metrics ? [narrow ? metrics * 24 - 4 : 44] : []),
          ...(has("portions") ? [CONTROL + label] : []),
          ...(has("feed") ? [CONTROL] : []),
        ]);
      break;
    }
    case "day": {
      const metrics = has("bowl", "eaten", "progress");
      const rest =
        (has("icon", "name", "state", "next") ? HEADER : PADDING) +
        stack([
          ...(metrics ? [narrow ? metrics * 24 - 4 : 44] : []),
          ...(has("goal") ? [28] : []),
          ...controlRows,
        ]);
      height = rest;
      break;
    }
    case "dial": {
      const rest =
        (has("name") ? 40 : PADDING) +
        stack([
          ...(has("state", "next") ? [20] : []),
          ...(has("portions") ? [48] : []),
          ...(has("feed") ? [CONTROL] : []),
        ]);
      height = rest + (narrow ? 150 : 230);
      minHeight = rest + 140;
      break;
    }
    case "graph":
      height =
        (has("icon", "name") ? 40 : PADDING) +
        (has("eaten") ? 40 : 0) +
        stack([
          ...(has("graph") ? [110] : []),
          ...new Array<number>(
            has("bowl", "progress") + (has("state", "next") ? 1 : 0),
          ).fill(24),
          ...controlRows,
        ]);
      break;
  }
  if (has("plan", "meals")) {
    const list = (entries: number) => entries * DAY_ENTRY + GAP;
    minHeight = (minHeight ?? height) + list(2);
    height += list(5);
  }
  const rows = rowsFor(height);
  return {
    columns: 12,
    min_columns: 6,
    rows,
    min_rows: minHeight ? rowsFor(minHeight) : rows,
  };
};
