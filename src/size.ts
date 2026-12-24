/** How many rows of a sections view the card needs. */
import {
  isShown,
  layoutOf,
  type Element,
  type FeederCardConfig,
} from "./config";
import type { LovelaceGridOptions } from "./ha/types";
import { LAYOUT } from "./layouts";
import { logHeight } from "./pieces/log";
import { CONTROL, rowsFor, rowsHeight, type Space } from "./rows";

/** Below these columns the portions and the button don't fit side by side. */
const WIDE_COLUMNS = 9;

const spaceOf = (config: FeederCardConfig): Space => {
  const has = (...elements: Element[]) =>
    elements.filter((element) => isShown(config, element)).length;
  const columns = config.grid_options?.columns;
  const narrow = typeof columns === "number" && columns < WIDE_COLUMNS;
  const controls = has("portions", "feed");
  return {
    config,
    has,
    narrow,
    controls: new Array<number>(narrow ? controls : Math.min(1, controls)).fill(
      CONTROL,
    ),
  };
};

const rowsOf = (config: FeederCardConfig) => {
  const space = spaceOf(config);
  const { height, minHeight } = LAYOUT[layoutOf(config)].height(space);
  const log = logHeight(space);
  return {
    rows: rowsFor(height + log.height),
    minRows: rowsFor((minHeight ?? height) + (log.minHeight ?? 0)),
  };
};

export const gridOptions = (config: FeederCardConfig): LovelaceGridOptions => {
  const { rows, minRows } = rowsOf(config);
  return { columns: 12, min_columns: 6, rows, min_rows: minRows };
};

/** Height in pixels of the rows that the content needs. */
export const naturalHeight = (config: FeederCardConfig): number =>
  rowsHeight(rowsOf(config).rows);

/** Whether a height has at least one row more than the content needs. */
export const isTall = (config: FeederCardConfig, height: number): boolean =>
  height >= rowsHeight(Number(rowsOf(config).rows) + 1);
