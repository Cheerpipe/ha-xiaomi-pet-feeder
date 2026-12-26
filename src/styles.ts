/**
 * Built on the variables of the native cards, so themes apply as they do to
 * a tile. Everything is in a cascade layer: styles outside of one always win,
 * so a rule added with UIX needs no `!important` nor a longer selector.
 *
 * Each piece and each layout has its own styles next to its markup. They go
 * in this order: the card, the pieces, and the layouts that adjust them.
 */
import type { CSSResultGroup } from "lit";
import { LAYOUT } from "./layouts";
import { baseStyles } from "./pieces/base";
import { controlsStyles } from "./pieces/controls";
import { goalStyles } from "./pieces/goal";
import { headerStyles } from "./pieces/header";
import { logStyles } from "./pieces/log";
import { metricsStyles } from "./pieces/metrics";
import { sensorStyles } from "./pieces/sensor";

export const cardStyles: CSSResultGroup = [
  baseStyles,
  headerStyles,
  controlsStyles,
  metricsStyles,
  goalStyles,
  logStyles,
  sensorStyles,
  ...Object.values(LAYOUT).flatMap(({ styles }) => styles ?? []),
];
