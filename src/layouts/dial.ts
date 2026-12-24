/** The food eaten against the goal, in the dial of the native thermostat. */
import { css, html, nothing } from "lit";
import { isUsable } from "../entities";
import { goalPercent, stateOf } from "../feeder";
import { formatPercent } from "../ha/format";
import type { HassEntity } from "../ha/types";
import { renderControls } from "../pieces/controls";
import { renderBackground } from "../pieces/header";
import { renderLog } from "../pieces/log";
import {
  bowlIcon,
  eatenLabel,
  NO_VALUE,
  reading,
  statusLine,
} from "../readings";
import { CONTROL, PADDING, stack } from "../rows";
import { shows, text, type View } from "../view";
import { arc, rect, SOFT, STRONG } from "./preview";
import type { LayoutDefinition } from "./types";

const TITLE = 40;
const LINE = 20;
const STEPPER = 48;

/** What the arc measures; without a goal, the schedule. */
const arcValue = (
  view: View,
): { label: string; text: string; value?: number } => {
  const { hass, config, feeder } = view;
  const { eaten, goal, progress } = feeder.entities;
  const percent =
    config.dial_value === "progress"
      ? undefined
      : goalPercent(stateOf(hass, eaten), stateOf(hass, goal));
  if (percent !== undefined) {
    return {
      label: text(view, "label.goal"),
      text: text(view, "card.goal_percent", {
        value: formatPercent(hass, percent),
      }),
      value: percent,
    };
  }
  const label = text(view, "label.progress");
  const stateObj = stateOf(hass, progress);
  return isUsable(stateObj)
    ? {
        label,
        text: `${label} ${hass.formatEntityState(stateObj)}`,
        value: Number(stateObj.state),
      }
    : { label, text: `${label} ${NO_VALUE}` };
};

const renderBigNumber = (stateObj: HassEntity) => {
  const value = Number(stateObj.state);
  return isUsable(stateObj) && !isNaN(value)
    ? html`
        <ha-big-number
          .value=${value}
          .unit=${stateObj.attributes.unit_of_measurement}
          .formatOptions=${{ maximumFractionDigits: 0 }}
        ></ha-big-number>
      `
    : html`<p>${NO_VALUE}</p>`;
};

const renderInfo = (view: View) => {
  const bowl = reading(view, "bowl");
  const eaten = reading(view, "eaten");
  const primary = eaten ?? bowl;
  return html`
    <div class="info">
      ${
        primary
          ? html`
              <p class="primary">
                ${eaten ? eatenLabel(view) : text(view, "label.bowl")}
              </p>
              ${renderBigNumber(primary.stateObj)}
            `
          : nothing
      }
      ${
        eaten && bowl
          ? html`
              <p class="secondary">
                <ha-state-icon
                  .icon=${bowlIcon(view, bowl.stateObj)}
                  .stateObj=${bowl.stateObj}
                ></ha-state-icon>
                ${text(view, "card.in_bowl", { value: bowl.text })}
              </p>
            `
          : nothing
      }
    </div>
  `;
};

export const dial: LayoutDefinition = {
  render: (view) => {
    const measured = arcValue(view);
    const line = statusLine(view);
    return html`
      ${renderBackground(view)}
      <div class="content">
        ${
          shows(view, "name")
            ? html`<p class="title">${view.feeder.name}</p>`
            : nothing
        }
        <div class="gauge-area">
          <div class="gauge">
            <ha-control-circular-slider
              readonly
              .label=${measured.label}
              .value=${measured.value && Math.min(100, measured.value)}
              .min=${0}
              .max=${100}
            ></ha-control-circular-slider>
            ${renderInfo(view)}
            ${
              shows(view, "progress")
                ? html`<div class="foot">${measured.text}</div>`
                : nothing
            }
          </div>
        </div>
        ${line ? html`<p class="state-line">${line}</p>` : nothing}
        ${renderLog(view)}
        ${renderControls(view, { legend: true, stepper: true })}
      </div>
    `;
  },

  height: ({ has, narrow }) => {
    const rest =
      (has("name") ? TITLE : PADDING) +
      stack([
        ...(has("state", "next") ? [LINE] : []),
        ...(has("portions") ? [STEPPER] : []),
        ...(has("feed") ? [CONTROL] : []),
      ]);
    return { height: rest + (narrow ? 150 : 230), minHeight: rest + 140 };
  },

  styles: css`
    @layer feeder {
      .dial .content {
        flex: 1;
        min-height: 0;
        padding: 12px;
        justify-content: center;
      }
      .dial .controls {
        flex-direction: column;
        flex-wrap: nowrap;
      }
      .dial .controls > * {
        flex: none;
      }
      /* The log shares the height with the dial. */
      .dial.fixed-height .entries {
        flex-basis: 140px;
      }
      .title {
        flex: none;
        margin: 0;
        padding: 0 18px;
        font-size: var(--ha-font-size-l);
        line-height: 24px;
        font-weight: var(--ha-font-weight-normal);
        text-align: center;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .gauge-area {
        flex: 1 1 230px;
        min-height: 130px;
        /* No taller than the largest dial that fits: see .gauge */
        max-height: calc(min(100cqw, 320px) / 1.08);
        container-type: size;
        display: flex;
        align-items: flex-start;
        justify-content: center;
      }
      .gauge {
        position: relative;
        /* The arc leaves the bottom of its square empty. */
        width: min(100cqw, 108cqh, 320px);
        aspect-ratio: 1;
        flex: none;
        container-type: inline-size;
      }
      ha-control-circular-slider {
        width: 100%;
        --control-circular-slider-color: var(
          --feeder-dial-color,
          var(--tile-color)
        );
      }
      .alert ha-control-circular-slider {
        --control-circular-slider-color: var(--feeder-alert-color);
      }
      .gauge .info {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1.5cqw;
        font-size: clamp(12px, 6cqw, 16px);
        line-height: 1.4;
        --mdc-icon-size: 16px;
      }
      .gauge .info p {
        margin: 0;
        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }
      .gauge .info .primary {
        font-weight: var(--ha-font-weight-medium);
      }
      .gauge ha-big-number {
        font-size: clamp(28px, 20cqw, 57px);
      }
      .gauge .foot {
        position: absolute;
        inset-inline: 0;
        bottom: 9%;
        text-align: center;
        font-size: var(--ha-font-size-s);
        line-height: 16px;
        color: var(--secondary-text-color);
      }
      @container (max-width: 190px) {
        .gauge .secondary ha-state-icon {
          display: none;
        }
      }
      .state-line {
        flex: none;
        margin: 0;
        text-align: center;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
        color: var(--secondary-text-color);
      }
      .alert .state-line {
        color: var(--primary-text-color);
        font-weight: var(--ha-font-weight-medium);
      }
    }
  `,

  preview:
    arc("M34.3 38.7 A18 18 0 1 1 59.7 38.7", SOFT) +
    arc("M34.3 38.7 A18 18 0 0 1 47 8", STRONG) +
    rect(39, 23, 16, 6, STRONG) +
    rect(8, 46, 78, 8, STRONG, 3),
};
