/**
 * The food of each day: a row each for a few, and columns for the rest.
 *
 * Sizes are given as variables and not as styles of the element, which a rule
 * added with UIX could only change with `!important`.
 */
import { css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { readGoal, stateOf } from "../feeder";
import { showMoreInfo } from "../ha/actions";
import { NO_VALUE } from "../readings";
import { showsStat } from "./config";
import type { Day } from "./days";
import {
  amountParts,
  amountText,
  describeDay,
  formatDate,
  relativeDay,
  statText,
  type StatsView,
} from "./view";

/** Up to these days, each one has a row with its name. */
const ROWS = 3;
/** Up to these days, each column has its amount above. */
const LABELED = 7;
/** Up to these days, there is room for the number of most of them. */
const NUMBERED = 14;

const goalOf = (view: StatsView): number | undefined =>
  showsStat(view.config, "goal")
    ? readGoal(stateOf(view.hass, view.entities.goal))
    : undefined;

/** The arrows go through the days, which are a single stop for the tab key. */
const onKeyDown =
  ({ days, selected, select }: StatsView, newestFirst: boolean) =>
  (ev: KeyboardEvent): void => {
    const index = days.indexOf(selected);
    const older = newestFirst ? "ArrowDown" : "ArrowLeft";
    const newer = newestFirst ? "ArrowUp" : "ArrowRight";
    const target =
      ev.key === older
        ? index - 1
        : ev.key === newer
          ? index + 1
          : ev.key === "Home"
            ? newestFirst
              ? days.length - 1
              : 0
            : ev.key === "End"
              ? newestFirst
                ? 0
                : days.length - 1
              : undefined;
    if (target === undefined) return;
    ev.preventDefault();
    const day = days[target];
    if (!day) return;
    select(day.date);
    (ev.currentTarget as HTMLElement)
      .querySelector<HTMLElement>(`[data-date="${day.date}"]`)
      ?.focus();
  };

const dayClasses = ({ selected, loading }: StatsView, day: Day) =>
  classMap({
    day: true,
    today: !day.ago,
    selected: day === selected,
    "no-data": day.value === undefined && !loading,
  });

const renderDay = (view: StatsView, day: Day, content: unknown) => {
  const { selected, select } = view;
  const label = describeDay(view, day);
  return html`
    <button
      type="button"
      class=${dayClasses(view, day)}
      data-date=${day.date}
      title=${label}
      aria-label=${label}
      aria-pressed=${day === selected ? "true" : "false"}
      tabindex=${day === selected ? 0 : -1}
      @click=${(ev: Event) => {
        ev.stopPropagation();
        select(day.date);
      }}
    >
      ${content}
    </button>
  `;
};

const renderRows = (
  view: StatsView,
  percent: (value: number | undefined) => string,
  goal: number | undefined,
) => {
  const { hass, feeder, days } = view;
  return html`
    <div
      class="chart days-rows"
      role="group"
      aria-label=${statText(view, "stats.chart")}
      @keydown=${onKeyDown(view, true)}
    >
      ${[...days].reverse().map((day) => {
        const relative = relativeDay(hass, day.ago);
        const date = formatDate(hass, day.date, {
          weekday: "short",
          day: "numeric",
        });
        return renderDay(
          view,
          day,
          html`
            <span class="label">
              ${relative ?? date}
              ${
                day.ago
                  ? relative
                    ? html`<small>${date}</small>`
                    : nothing
                  : html`<small>${statText(view, "stats.so_far_short")}</small>`
              }
            </span>
            <span class="track">
              <span class="bar" style=${`--size:${percent(day.value)}`}></span>
              ${
                goal
                  ? html`<span
                      class="goal-line"
                      style=${`--goal:${percent(goal)}`}
                    ></span>`
                  : nothing
              }
            </span>
            <span class="value">
              ${
                day.value === undefined
                  ? NO_VALUE
                  : amountText(hass, feeder.main, day.value)
              }
            </span>
          `,
        );
      })}
    </div>
  `;
};

/** The name of a day under its column, for the ones that have room. */
const axisLabel = (
  { hass, days, selected, width }: StatsView,
  { ago, date }: Day,
): string => {
  const count = days.length;
  if (count > NUMBERED) {
    if (ago % (width === "tiny" ? 14 : 7)) return "";
    return ago
      ? formatDate(hass, date, { day: "numeric", month: "short" })
      : relativeDay(hass, 0)!;
  }
  const tiny = width === "tiny";
  if (count <= LABELED) {
    return ago || tiny
      ? formatDate(hass, date, { weekday: tiny ? "narrow" : "short" })
      : relativeDay(hass, 0)!;
  }
  if (!ago) return relativeDay(hass, 0)!;
  if (tiny) return "";
  return ago % 2 && date !== selected.date ? "" : String(+date.slice(8));
};

const renderColumns = (
  view: StatsView,
  percent: (value: number | undefined) => string,
  goal: number | undefined,
) => {
  const { hass, feeder, days, selected } = view;
  const labeled = days.length <= LABELED;
  return html`
    <div
      class=${classMap({
        chart: true,
        "days-columns": true,
        labeled,
        many: days.length > NUMBERED,
      })}
      role="group"
      aria-label=${statText(view, "stats.chart")}
      @keydown=${onKeyDown(view, false)}
    >
      <div class="plot">
        <div class="bars">
          ${days.map((day) =>
            renderDay(
              view,
              day,
              html`
                <span
                  class="bar"
                  style=${`--size:${percent(day.value)}`}
                ></span>
                ${
                  labeled && day.value !== undefined
                    ? html`<span
                        class="amount"
                        style=${`--size:${percent(day.value)};--goal:${percent(goal)}`}
                        >${amountParts(hass, feeder.main, day.value).value}</span
                      >`
                    : nothing
                }
              `,
            ),
          )}
          ${
            goal
              ? html`<div
                  class="goal-line"
                  style=${`--goal:${percent(goal)}`}
                ></div>`
              : nothing
          }
        </div>
      </div>
      <div class="axis" aria-hidden="true">
        ${days.map(
          (day) => html`
            <span class=${day === selected ? "selected" : ""}
              >${axisLabel(view, day)}</span
            >
          `,
        )}
      </div>
    </div>
  `;
};

export const renderChart = (view: StatsView) => {
  const { host, hass, entities, days } = view;
  const goal = goalOf(view);
  const most = Math.max(goal ?? 0, ...days.map(({ value }) => value ?? 0)) || 1;
  const percent = (value = 0) =>
    `${Math.min(100, Math.max(0, (value / most) * 100))}%`;
  const goalObj = stateOf(hass, entities.goal);
  return html`
    ${
      days.length <= ROWS
        ? renderRows(view, percent, goal)
        : renderColumns(view, percent, goal)
    }
    ${
      goal && goalObj
        ? html`
            <button
              type="button"
              class="goal-key"
              @click=${(ev: Event) => {
                ev.stopPropagation();
                showMoreInfo(host, goalObj.entity_id);
              }}
            >
              <span class="dash"></span>
              ${statText(view, "label.goal")}:
              ${hass.formatEntityState(goalObj)}
            </button>
          `
        : nothing
    }
  `;
};

export const chartStyles = css`
  @layer feeder {
    .chart {
      flex: 1 1 150px;
      min-height: 90px;
      margin: 0 4px;
      display: flex;
      flex-direction: column;
    }
    .day {
      position: relative;
      padding: 0;
    }
    .day::before {
      content: "";
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: var(--primary-text-color);
      opacity: 0;
      transition: opacity 180ms ease-in-out;
    }
    .day.selected:not(.today)::before {
      opacity: 0.05;
    }
    @media (hover: hover) {
      .day:hover::before {
        opacity: 0.05;
      }
    }
    .bar {
      position: relative;
      background: var(--feeder-bar-color, var(--tile-color));
    }
    /* The day isn't over: the bar is an outline that is still filling. */
    .today .bar {
      background: color-mix(
        in srgb,
        var(--feeder-today-color, var(--feeder-bar-color, var(--tile-color)))
          35%,
        transparent
      );
      box-shadow: inset 0 0 0 1.5px
        var(--feeder-today-color, var(--feeder-bar-color, var(--tile-color)));
    }
    /* Unknown isn't zero. */
    .no-data .bar {
      background: repeating-linear-gradient(
        135deg,
        var(--divider-color) 0 1.5px,
        transparent 1.5px 6px
      );
      box-shadow: none;
    }

    .plot {
      flex: 1;
      min-height: 0;
      display: flex;
    }
    .labeled .plot {
      padding-top: 20px;
    }
    .bars {
      flex: 1;
      position: relative;
      display: flex;
      border-bottom: 1px solid var(--divider-color);
    }
    .days-columns .day {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      border-radius: 4px 4px 0 0;
    }
    .days-columns .bar {
      width: calc(100% - 2px);
      max-width: var(--feeder-bar-width, 24px);
      height: var(--size);
      min-height: 2px;
      border-radius: 4px 4px 0 0;
      transition: height 300ms ease-in-out;
    }
    .days-columns .no-data .bar {
      height: 100%;
      border-radius: 0;
    }
    .amount {
      /* Above its bar, or above the line of the goal if that would cross it. */
      --to-goal: calc(var(--goal) - var(--size));
      position: absolute;
      bottom: calc(
        var(--size) + 2px +
          min(
            max(var(--to-goal), 0px),
            max(0px, (18px - var(--to-goal)) * 1000)
          )
      );
      left: 50%;
      transform: translateX(-50%);
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      transition: bottom 300ms ease-in-out;
    }
    .axis {
      flex: none;
      display: flex;
      height: 20px;
      font-size: var(--ha-font-size-s);
      line-height: 20px;
      color: var(--secondary-text-color);
    }
    .axis span {
      flex: 1 1 0;
      min-width: 0;
      display: flex;
      justify-content: center;
      white-space: nowrap;
    }
    .many .axis span:last-child {
      justify-content: flex-end;
    }
    .axis .selected {
      color: var(--primary-text-color);
      font-weight: var(--ha-font-weight-medium);
    }
    /* The days go from left to right in every language. */
    .days-columns {
      direction: ltr;
    }

    .goal-line {
      position: absolute;
      pointer-events: none;
      border: 0 dashed
        var(--feeder-goal-line-color, var(--secondary-text-color));
    }
    .bars > .goal-line {
      inset-inline: 0;
      bottom: var(--goal);
      border-top-width: 1.5px;
    }
    .track > .goal-line {
      inset-block: -5px;
      inset-inline-start: var(--goal);
      border-inline-start-width: 1.5px;
    }
    .goal-key {
      flex: none;
      align-self: flex-start;
      display: flex;
      align-items: center;
      gap: 6px;
      max-width: 100%;
      margin-top: -4px;
      padding: 0 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--secondary-text-color);
    }
    .dash {
      flex: none;
      width: 16px;
      border-top: 1.5px dashed
        var(--feeder-goal-line-color, var(--secondary-text-color));
    }

    .days-rows {
      display: grid;
      grid-template-columns: auto 1fr auto;
      grid-auto-rows: minmax(28px, 64px);
      align-content: center;
      column-gap: 12px;
    }
    .days-rows .day {
      display: grid;
      grid-template-columns: subgrid;
      grid-column: 1 / -1;
      align-items: center;
      margin: 0 -4px;
      padding: 0 4px;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      text-align: start;
    }
    .days-rows small {
      margin-inline-start: 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .days-rows .value {
      text-align: end;
      white-space: nowrap;
    }
    .track {
      position: relative;
      height: 12px;
      border-radius: 4px;
      background: color-mix(
        in srgb,
        var(--feeder-bar-color, var(--tile-color)) 12%,
        transparent
      );
    }
    .track .bar {
      display: block;
      width: var(--size);
      height: 100%;
      border-start-end-radius: 4px;
      border-end-end-radius: 4px;
      transition: width 300ms ease-in-out;
    }
    .days-rows .no-data .bar {
      width: 100%;
    }
    @container (max-width: 240px) {
      .days-rows small {
        display: none;
      }
      .days-rows {
        column-gap: 8px;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .bar,
      .amount,
      .day::before {
        transition: none;
      }
    }
  }
`;
