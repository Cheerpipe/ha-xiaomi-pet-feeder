/** The readings side by side. */
import { css, html } from "lit";
import { portionsControlOf } from "../config";
import { renderControls } from "../pieces/controls";
import { renderTileFrame } from "../pieces/header";
import { renderLog } from "../pieces/log";
import { metricsHeight, renderMetrics } from "../pieces/metrics";
import { statusLine } from "../readings";
import { CONTROL, HEADER, PADDING, stack } from "../rows";
import { rect, SOFT, STRONG, tileHeader } from "./preview";
import type { LayoutDefinition } from "./types";

const LEGEND = 20;

export const overview: LayoutDefinition = {
  render: (view) =>
    renderTileFrame(
      view,
      statusLine(view),
      html`
        ${renderMetrics(view, { goal: true })} ${renderLog(view)}
        ${renderControls(view, { legend: true })}
      `,
    ),

  height: (space) => {
    const { has, config } = space;
    const legend = portionsControlOf(config) === "buttons" ? 0 : LEGEND;
    return {
      height:
        (has("icon", "name", "state", "next") ? HEADER : PADDING) +
        stack([
          ...metricsHeight(space),
          ...(has("portions") ? [CONTROL + legend] : []),
          ...(has("feed") ? [CONTROL] : []),
        ]),
    };
  },

  styles: css`
    @layer feeder {
      .overview .controls {
        flex-direction: column;
        flex-wrap: nowrap;
      }
      .overview .controls > * {
        flex: none;
      }
    }
  `,

  preview:
    tileHeader +
    [8, 36, 64].map((x) => rect(x, 25, 18, 5, STRONG)).join("") +
    [8, 27.5, 47, 66.5].map((x) => rect(x, 35, 17.5, 8, SOFT, 2)).join("") +
    rect(8, 46, 78, 8, STRONG, 3),
};
