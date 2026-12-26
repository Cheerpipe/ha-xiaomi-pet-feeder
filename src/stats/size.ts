/** How many rows of a sections view the statistics card needs. */
import type { LovelaceGridOptions } from "../ha/types";
import { HEADER, READING, ROW } from "../pieces/sensor";
import { CONTROL, PADDING, rowsFor, rowsHeight, stack } from "../rows";
import { showsStat, type StatsCardConfig, type StatsElement } from "./config";

const CHART = 150;
const MIN_CHART = 90;
/** What the goal's name adds below the graph. */
const GOAL = 24;
const METRICS = 44;
/** One below the other. */
const NARROW_METRIC = 24;
/** Below these columns the averages don't fit side by side. */
const WIDE_COLUMNS = 7;

const rowsOf = (config: StatsCardConfig) => {
  const has = (...elements: StatsElement[]) =>
    elements.filter((element) => showsStat(config, element)).length;
  const columns = config.grid_options?.columns;
  const narrow = typeof columns === "number" && columns < WIDE_COLUMNS;
  const metrics = has("average", "highest", "lowest");
  const heights = (chart: number) =>
    (has("icon", "name") ? HEADER : PADDING) +
    (has("total") ? READING : 0) +
    stack([
      ...(has("days_control") ? [CONTROL] : []),
      ...(has("chart") ? [chart + (has("goal") ? GOAL : 0)] : []),
      ...(metrics ? [narrow ? metrics * NARROW_METRIC - 4 : METRICS] : []),
      // An alert is rare: it takes its room from the graph.
      ...new Array<number>(
        has("bowl", "last_meal", "next", "dispensed", "desiccant"),
      ).fill(ROW),
    ]) +
    PADDING;
  return {
    rows: rowsFor(heights(CHART)),
    minRows: rowsFor(heights(MIN_CHART)),
  };
};

export const statsGridOptions = (
  config: StatsCardConfig,
): LovelaceGridOptions => {
  const { rows, minRows } = rowsOf(config);
  return { columns: 12, min_columns: 6, rows, min_rows: minRows };
};

/** Whether a height has at least one row more than the content needs. */
export const isTallStats = (config: StatsCardConfig, height: number): boolean =>
  height >= rowsHeight(rowsOf(config).rows + 1);
