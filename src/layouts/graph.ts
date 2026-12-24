/** What the pet ate in each hour, with the header of the sensor card. */
import { css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import { stateOf } from "../feeder";
import { formatHour } from "../ha/format";
import type { HassEntity } from "../ha/types";
import { renderControls } from "../pieces/controls";
import { renderBackground, renderIcon } from "../pieces/header";
import { renderLog } from "../pieces/log";
import { bowlIcon, goalOf, reading, stateParts } from "../readings";
import { PADDING, stack } from "../rows";
import { moreInfo, shows, text, type View } from "../view";
import { rect, SOFT, STRONG } from "./preview";
import type { LayoutDefinition } from "./types";

const HEADER = 40;
const READING = 40;
const CHART = 110;
const ROW = 24;

const renderHeader = (view: View) => {
  const icon = shows(view, "icon");
  const name = shows(view, "name");
  if (!icon && !name) return nothing;
  return html`
    <div class="header">
      ${name ? html`<span class="name">${view.feeder.name}</span>` : nothing}
      ${icon ? renderIcon(view) : nothing}
    </div>
  `;
};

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

interface Row {
  stateObj: HassEntity;
  label: string;
  text: string;
  icon?: string;
  alert?: boolean;
}

/** What needs attention or, if nothing does, what comes next. */
const statusRow = (view: View): Row | undefined => {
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
  ].filter((row): row is Row => Boolean(row));
  if (!rows.length) return nothing;
  return html`
    <div class="rows">
      ${rows.map(
        (row) => html`
          <button
            type="button"
            class=${classMap({ row: true, alert: Boolean(row.alert) })}
            @click=${moreInfo(view, row.stateObj.entity_id)}
          >
            <ha-state-icon
              .icon=${row.icon}
              .stateObj=${row.stateObj}
            ></ha-state-icon>
            <span class="label">${row.label}</span>
            <span class="value">${row.text}</span>
          </button>
        `,
      )}
    </div>
  `;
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
      .header {
        flex: none;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 0 4px;
        font-size: var(--ha-font-size-l);
        line-height: 24px;
        font-weight: var(--ha-font-weight-medium);
        color: var(--secondary-text-color);
      }
      .header .name {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .header .icon {
        margin-inline-start: auto;
        color: var(--tile-color);
      }
      .alert .header .icon {
        color: var(--feeder-alert-color);
      }
      .reading {
        flex: none;
        padding: 0 4px;
        font-size: var(--ha-font-size-3xl);
        line-height: 32px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .reading .unit {
        font-size: var(--ha-font-size-l);
        color: var(--secondary-text-color);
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
      .rows {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        min-height: 24px;
        padding: 0 4px;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
        text-align: start;
      }
      .row ha-state-icon {
        color: var(--state-icon-color);
        --mdc-icon-size: 22px;
      }
      .row.alert ha-state-icon {
        color: var(--feeder-alert-color);
      }
      .row .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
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
