/** What the pet ate in each hour, with the header of the sensor card. */
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { stateOf } from "../feeder";
import { formatHour } from "../ha/format";
import { renderControls } from "../pieces/controls";
import { renderBackground, renderIcon } from "../pieces/header";
import { renderLog } from "../pieces/log";
import {
  HEADER,
  READING,
  renderSensorHeader,
  renderSensorRows,
  ROW,
  type SensorRow,
} from "../pieces/sensor";
import { bowlIcon, goalOf, reading, stateParts } from "../readings";
import { PADDING, stack } from "../rows";
import { shows, text, type View } from "../view";
import { rect, SOFT, STRONG } from "./preview";
import type { LayoutDefinition } from "./types";

const CHART = 110;

const renderHeader = (view: View) =>
  renderSensorHeader(
    shows(view, "name") ? view.feeder.name : undefined,
    shows(view, "icon") ? renderIcon(view) : undefined,
  );

/** "31 g eaten today", or "31 of 40 g eaten today", with a big number. */
const renderReading = (
  view: View,
  { value, unit }: { value: string; unit?: string },
) => {
  const goal = goalOf(view);
  const amount = goal
    ? text(view, "card.of_goal", {
        value: "",
        goal: view.hass.formatEntityState(goal),
      }).trim()
    : (unit ?? "");
  return html`
    <div class="reading">
      ${value}
      <span class="unit">
        ${text(view, "card.eaten_today", { value: amount }).trim()}
      </span>
    </div>
  `;
};

const renderChart = (view: View, unit: string) => {
  const { hass, hours = [] } = view;
  const most = Math.max(...hours, 1);
  return html`
    <div class="chart">
      <div class="bars" role="img" aria-label=${text(view, "label.eaten")}>
        ${hours.map(
          (grams, hour) => html`
            <div
              class="bar"
              style=${styleMap({ height: `${(grams / most) * 100}%` })}
              title=${`${formatHour(hass, hour)}: ${Math.round(grams)} ${unit}`}
            ></div>
          `,
        )}
      </div>
      <div class="axis" aria-hidden="true">
        ${[0, 6, 12, 18].map(
          (hour) => html`
            <span style=${styleMap({ left: `${(hour / 24) * 100}%` })}
              >${formatHour(hass, hour)}</span
            >
          `,
        )}
      </div>
    </div>
  `;
};

/** What needs attention or, if nothing does, what comes next. */
const statusRow = (view: View): SensorRow | undefined => {
  const { hass, feeder } = view;
  const { entities, notice, next, alert } = feeder;
  const nextObj = stateOf(hass, entities.next);
  const showsNext = Boolean(next && nextObj && shows(view, "next"));
  if (shows(view, "state") && (notice || !showsNext)) {
    const stateObj = alert?.stateObj ?? stateOf(hass, entities.status);
    return (
      stateObj && {
        stateObj,
        label: text(view, "label.state"),
        text: notice ?? hass.formatEntityState(stateObj),
        alert: Boolean(alert),
      }
    );
  }
  return showsNext
    ? { stateObj: nextObj!, label: text(view, "label.next"), text: next! }
    : undefined;
};

const renderRows = (view: View) => {
  const bowl = reading(view, "bowl");
  const progress = reading(view, "progress");
  const rows = [
    bowl && {
      ...bowl,
      label: text(view, "label.bowl"),
      icon: bowlIcon(view, bowl.stateObj),
    },
    progress && { ...progress, label: text(view, "label.progress") },
    statusRow(view),
  ].filter((row): row is SensorRow => Boolean(row));
  return renderSensorRows(view, rows);
};

export const graph: LayoutDefinition = {
  render: (view) => {
    const eaten = reading(view, "eaten");
    const parts = eaten && stateParts(view, eaten.stateObj);
    return html`
      ${renderBackground(view)}
      <div class="content">
        ${renderHeader(view)} ${parts ? renderReading(view, parts) : nothing}
        ${shows(view, "graph") ? renderChart(view, parts?.unit ?? "g") : nothing}
        ${renderRows(view)} ${renderLog(view)} ${renderControls(view)}
      </div>
    `;
  },

  height: ({ has, controls }) => ({
    height:
      (has("icon", "name") ? HEADER : PADDING) +
      (has("eaten") ? READING : 0) +
      stack([
        ...(has("graph") ? [CHART] : []),
        ...new Array<number>(
          has("bowl", "progress") + Math.min(1, has("state", "next")),
        ).fill(ROW),
        ...controls,
      ]),
  }),

  styles: css`
    @layer feeder {
      .graph .content {
        flex: 1;
        min-height: 0;
        padding: 12px;
      }
      /* The log shares the height with the graph. */
      .graph.fixed-height .entries {
        flex-basis: 140px;
      }
      .chart {
        flex: 1 1 110px;
        min-height: 60px;
        display: flex;
        flex-direction: column;
        padding: 0 4px;
      }
      .bars {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: flex-end;
        gap: 2px;
        border-bottom: 1px solid var(--divider-color);
      }
      .bar {
        flex: 1;
        min-width: 0;
        border-radius: 3px 3px 0 0;
        background: var(--feeder-bar-color, var(--tile-color));
        transition: height 300ms ease-in-out;
        pointer-events: auto;
      }
      .axis {
        position: relative;
        height: 20px;
        font-size: var(--ha-font-size-s);
        line-height: 20px;
        color: var(--secondary-text-color);
      }
      .axis span {
        position: absolute;
        transform: translateX(-50%);
        white-space: nowrap;
      }
      .axis span:first-child {
        transform: none;
      }
      /* The hours go from left to right in every language. */
      .bars,
      .axis {
        direction: ltr;
      }
      @container (max-width: 240px) {
        .axis span:nth-child(even) {
          display: none;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .bar {
          transition: none;
        }
      }
    }
  `,

  preview:
    rect(8, 8, 26, 5, STRONG) +
    [6, 12, 3, 18, 9, 14, 5, 10]
      .map((height, i) => rect(8 + i * 10, 40 - height, 8, height, STRONG, 1.5))
      .join("") +
    rect(8, 46, 37, 8, SOFT, 3) +
    rect(49, 46, 37, 8, STRONG, 3),
};
