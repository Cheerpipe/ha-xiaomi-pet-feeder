/** The daily plan, similar to the home screen of Xiaomi's app. */
import { html } from "lit";
import { renderControls } from "../pieces/controls";
import { renderGoal } from "../pieces/goal";
import { renderTileFrame } from "../pieces/header";
import { renderLog } from "../pieces/log";
import { metricsHeight, renderMetrics } from "../pieces/metrics";
import { statusLine } from "../readings";
import { HEADER, PADDING, stack } from "../rows";
import { rect, SOFT, STRONG } from "./preview";
import type { LayoutDefinition } from "./types";

const GOAL = 28;

export const day: LayoutDefinition = {
  render: (view) =>
    renderTileFrame(
      view,
      statusLine(view),
      html`
        ${renderMetrics(view)} ${renderGoal(view)} ${renderLog(view)}
        ${renderControls(view)}
      `,
    ),

  height: (space) => ({
    height:
      (space.has("icon", "name", "state", "next") ? HEADER : PADDING) +
      stack([
        ...metricsHeight(space),
        ...(space.has("goal") ? [GOAL] : []),
        ...space.controls,
      ]),
  }),

  preview:
    rect(8, 8, 26, 5, STRONG) +
    rect(8, 17, 78, 4, SOFT) +
    rect(8, 17, 52, 4, STRONG) +
    [27, 36, 45]
      .map(
        (y, i) =>
          rect(8, y, 6, 6, i ? STRONG : SOFT) +
          rect(18, y + 1.5, 34, 3, SOFT) +
          rect(72, y + 1.5, 14, 3, SOFT),
      )
      .join(""),
};
