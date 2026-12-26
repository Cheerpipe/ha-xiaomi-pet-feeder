/** The statistics card: the food of each day, its summary and the feeder. */
import { css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { isUsable } from "../entities";
import { formatNextFeeding, stateOf } from "../feeder";
import { formatTime } from "../ha/format";
import type { HassEntity } from "../ha/types";
import { renderBackground } from "../pieces/header";
import {
  renderSensorHeader,
  renderSensorRows,
  type SensorRow,
} from "../pieces/sensor";
import { NO_VALUE } from "../readings";
import { chartStyles, renderChart } from "./chart";
import { dayOptions, showsStat, type StatsElement } from "./config";
import { summarize, type Day } from "./days";
import {
  amountParts,
  amountText,
  longDay,
  statText,
  type StatsView,
} from "./view";

const shows = ({ config }: StatsView, element: StatsElement): boolean =>
  showsStat(config, element);

const renderHeader = (view: StatsView) => {
  const { hass, config, feeder, entities } = view;
  const { alert } = feeder;
  const stateObj = stateOf(hass, entities.bowl) ?? feeder.main;
  return renderSensorHeader(
    shows(view, "name") ? feeder.name : undefined,
    shows(view, "icon")
      ? html`
          <ha-state-icon
            class="icon"
            .icon=${alert ? undefined : config.icon}
            .stateObj=${alert?.stateObj ?? stateObj}
          ></ha-state-icon>
        `
      : undefined,
  );
};

/** "41 g · Wednesday, December 23": the day that is chosen, or today. */
const renderTotal = (view: StatsView) => {
  if (!shows(view, "total")) return nothing;
  const { hass, feeder, selected, loading, width } = view;
  const day = longDay(hass, selected);
  const name =
    selected.ago || width === "tiny"
      ? day
      : statText(view, "stats.so_far", { day });
  const { value, unit } =
    selected.value === undefined
      ? {
          value: NO_VALUE,
          unit: loading ? "" : statText(view, "stats.no_data"),
        }
      : amountParts(hass, feeder.main, selected.value);
  return html`
    <div class="reading" aria-live="polite">
      ${value}
      <span class="unit">${[unit, name].filter(Boolean).join(" · ")}</span>
    </div>
  `;
};

const renderDaysControl = (view: StatsView) => {
  if (!shows(view, "days_control")) return nothing;
  const { config, days, setDays, width } = view;
  return html`
    <ha-control-select
      class="days-control"
      .label=${statText(view, "editor.days")}
      .value=${String(days.length)}
      .options=${dayOptions(config).map((option) => ({
        value: String(option),
        label:
          width === "wide"
            ? statText(view, "stats.days", { days: option })
            : String(option),
        ariaLabel: statText(view, "stats.days", { days: option }),
      }))}
      @value-changed=${(ev: CustomEvent<{ value?: string }>) => {
        ev.stopPropagation();
        const value = Number(ev.detail.value);
        if (value) setDays(value);
      }}
    ></ha-control-select>
  `;
};

interface Metric {
  name: string;
  label: string;
  value?: number;
  day?: Day;
}

const renderSummary = (view: StatsView) => {
  const { hass, feeder, select, width } = view;
  const { average, days, highest, lowest } = summarize(view.days);
  const metrics: Metric[] = [];
  if (shows(view, "average")) {
    metrics.push({
      name: "average",
      label:
        days > 1 && width !== "tiny"
          ? statText(view, "stats.average_of", { days })
          : statText(view, "stats.average"),
      value: average,
    });
  }
  for (const [name, day] of [
    ["highest", highest],
    ["lowest", lowest],
  ] as const) {
    if (!shows(view, name)) continue;
    const label = statText(view, `stats.${name}`);
    metrics.push({ name, label, value: day?.value, day });
  }
  if (!metrics.length) return nothing;
  return html`
    <div class="metrics">
      ${metrics.map(({ name, label, value, day }) => {
        const content = html`
          <span class="value">
            ${value === undefined ? NO_VALUE : amountText(hass, feeder.main, value)}
          </span>
          <span class="label" title=${label}>${label}</span>
        `;
        // The day with the most or the least food can be shown in the graph.
        return day
          ? html`
              <button
                type="button"
                class="metric ${name}"
                @click=${(ev: Event) => {
                  ev.stopPropagation();
                  select(day.date);
                }}
              >
                ${content}
                <ha-ripple></ha-ripple>
              </button>
            `
          : html`<div class="metric ${name}">${content}</div>`;
      })}
    </div>
  `;
};

interface FeedingRecord {
  time?: string;
  type?: string;
  grams?: number | null;
}

/** "15:40 · 4 g", from the feeding log of today. */
const lastMeal = (
  { hass, width }: StatsView,
  stateObj: HassEntity,
): string | undefined => {
  const records = stateObj.attributes.records as FeedingRecord[] | undefined;
  if (!Array.isArray(records)) return undefined;
  const meals = records
    .filter(({ type, time }) => type === "meal" && time)
    .map(({ time, grams }) => ({ time: new Date(time!), grams }))
    .sort((a, b) => b.time.getTime() - a.time.getTime());
  if (!meals.length) return statText({ hass }, "card.no_records");
  const [{ time, grams }] = meals;
  return [formatTime(hass, time), width !== "tiny" && grams && `${grams} g`]
    .filter(Boolean)
    .join(" · ");
};

const infoRows = (view: StatsView): SensorRow[] => {
  const { hass, feeder, entities } = view;
  const { alert, notice } = feeder;
  const rows: SensorRow[] = [];
  const add = (
    element: StatsElement,
    label: string,
    entityId: string | undefined,
    read: (stateObj: HassEntity) => string | undefined = (stateObj) =>
      isUsable(stateObj) ? hass.formatEntityState(stateObj) : NO_VALUE,
    icon?: string,
  ) => {
    const stateObj = stateOf(hass, entityId);
    if (!stateObj || !shows(view, element)) return;
    const text = read(stateObj);
    if (text) rows.push({ stateObj, label, text, icon });
  };
  if (notice && shows(view, "state")) {
    rows.push({
      stateObj:
        alert?.stateObj ?? stateOf(hass, entities.status) ?? feeder.main,
      label: statText(view, "label.state"),
      text: notice,
      alert: Boolean(alert),
    });
  }
  add("bowl", statText(view, "label.bowl"), entities.bowl);
  add(
    "last_meal",
    statText(view, "stats.last_meal"),
    entities.log,
    (stateObj) => lastMeal(view, stateObj),
    "mdi:paw",
  );
  add("next", statText(view, "label.next"), entities.next, (stateObj) =>
    formatNextFeeding(hass, stateObj),
  );
  add("dispensed", statText(view, "stats.dispensed"), entities.dispensed);
  add("desiccant", statText(view, "stats.desiccant"), entities.desiccant);
  return rows;
};

export const renderStats = (view: StatsView) => {
  const rows = infoRows(view);
  const summary = renderSummary(view);
  const chart = shows(view, "chart") ? renderChart(view) : nothing;
  const side = rows.length > 0 || summary !== nothing;
  return html`
    ${renderBackground(view)}
    <div class="content">
      ${renderHeader(view)}
      <div class=${classMap({ body: true, split: side && chart !== nothing })}>
        <div class="main">
          ${renderTotal(view)} ${renderDaysControl(view)} ${chart}
        </div>
        ${
          side
            ? html`<div class="side">
                ${summary} ${renderSensorRows(view, rows)}
              </div>`
            : nothing
        }
      </div>
    </div>
  `;
};

export const statsStyles = [
  chartStyles,
  css`
    @layer feeder {
      .content {
        flex: 1;
        min-height: 0;
        padding: 12px;
        justify-content: flex-start;
      }
      /* What is around it, like a popup, already has a margin. */
      ha-card.plain .content {
        padding-block: 0;
      }
      .body,
      .main,
      .side {
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
      }
      .body,
      .main {
        flex: 1;
        min-height: 0;
      }
      .side {
        flex: none;
      }
      .main:not(:has(*)) {
        display: none;
      }
      .days-control {
        flex: none;
        pointer-events: auto;
        --control-select-color: var(--feature-color);
        --control-select-padding: 0;
        --control-select-thickness: var(--feature-height);
        --control-select-border-radius: var(--feature-border-radius);
        --control-select-button-border-radius: var(--feature-border-radius);
      }
      .row .value {
        text-align: end;
      }
      div.metric {
        pointer-events: none;
      }
      /* It says how many days are in it. */
      .metric.average {
        flex-grow: 1.6;
      }
      @container (max-width: 240px) {
        .metric.average {
          flex-grow: 0;
        }
        .row {
          gap: 8px;
        }
        .row ha-state-icon,
        .row.alert .label {
          display: none;
        }
        .row.alert ha-state-icon {
          display: initial;
        }
      }

      /* A graph as high as a phone says nothing more: the room goes below. */
      .tall .main {
        flex: 0 1 auto;
      }
      .tall .chart {
        flex-basis: min(320px, 40vh);
      }
      .tall .body {
        gap: 20px;
      }
      .tall .rows {
        gap: 0;
      }
      .tall .row {
        min-height: 48px;
      }

      /* Side by side when it is wide, as in a full width section. */
      @container (min-width: 640px) {
        .body.split {
          flex-direction: row;
          gap: 32px;
        }
        .body.split .main {
          flex: 1 1 0;
        }
        .body.split .side {
          flex: 0 0 clamp(240px, 34%, 340px);
          justify-content: center;
          gap: 20px;
        }
      }
    }
  `,
];
