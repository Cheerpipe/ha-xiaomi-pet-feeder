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
  type Status,
  statusOf,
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

/** The status above the dial, like the readings of the native more-info. */
const renderCurrent = ({ label, value }: Status) => html`
  <div class="current">
    <p class="label">${label}</p>
    <p class="value">${value}</p>
  </div>
`;

export const dial: LayoutDefinition = {
  render: (view) => {
    const measured = arcValue(view);
    const status = statusOf(view);
    const { tall } = view;
    return html`
      ${renderBackground(view)}
      <div class="content">
        ${
          shows(view, "name")
            ? html`<p class="title">${view.feeder.name}</p>`
            : nothing
        }
        ${tall && status ? renderCurrent(status) : nothing}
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
        ${
          !tall && status
            ? html`<p class="state-line">${status.line}</p>`
            : nothing
        }
        ${renderLog(view)}
        ${renderControls(view, { legend: true, stepper: !tall, weight: tall })}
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
        gap: min(2.5cqw, 8px);
        font-size: clamp(12px, 6cqw, 16px);
        line-height: var(--ha-line-height-normal);
        letter-spacing: 0.1px;
        --mdc-icon-size: 16px;
      }
      .gauge .info p {
        margin: 0;
        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
      }
      .gauge .info :is(.primary, .secondary) {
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
      /* Wider than a phone, the controls don't stretch with the card. */
      @container (min-width: 500px) {
        .dial .controls {
          align-self: center;
          width: 345px;
        }
      }

      /*
       * With height to spare, the places and sizes of the native more-info of
       * a climate: what is current at the top, the dial centered in what is
       * left, and the controls in a row at the bottom.
       */
      .dial.tall {
        --feature-height: 48px;
      }
      .dial.tall .content {
        padding: 24px;
        gap: 24px;
        justify-content: space-between;
      }
      .current {
        flex: none;
        text-align: center;
      }
      .current p {
        margin: 0;
        line-height: var(--ha-line-height-condensed);
      }
      .current .label {
        margin-bottom: 4px;
        font-size: var(--ha-font-size-m);
        letter-spacing: 0.4px;
        opacity: 0.8;
      }
      .current .value {
        font-size: var(--ha-font-size-xl);
        font-weight: var(--ha-font-weight-medium);
      }
      .dial.tall .gauge-area {
        flex: 1 1 296px;
        max-height: none;
        align-items: center;
      }
      .dial.tall:not(.has-day) .gauge {
        width: min(100cqw, 100cqh, 320px);
      }
      .dial.tall:not(.has-day) .current + .gauge-area {
        margin-top: 16px;
      }
      /* The log goes up to the arc, into the empty part of its square. */
      .dial.tall.has-day .gauge {
        margin-bottom: calc(min(100cqw, 108cqh, 320px) * -0.074);
      }
      .dial.tall.fixed-height .entries {
        flex: 1000 1 140px;
      }
      .dial.tall p.empty {
        flex: none;
        text-align: center;
      }
      .dial.tall .controls {
        flex-flow: row wrap;
        justify-content: center;
      }
      .dial.tall .controls > * {
        flex: 1 1 130px;
      }
      /* The segments and the slider need the whole width. */
      .dial.tall .portions:has(.legend) {
        flex-basis: 100%;
      }
      .dial.tall .feed {
        max-width: calc(50% - 6px);
      }
      @container (max-width: 271px) {
        .dial.tall .feed {
          max-width: none;
        }
      }
    }
  `,

  preview:
    arc("M34.3 38.7 A18 18 0 1 1 59.7 38.7", SOFT) +
    arc("M34.3 38.7 A18 18 0 0 1 47 8", STRONG) +
    rect(39, 23, 16, 6, STRONG) +
    rect(8, 46, 78, 8, STRONG, 3),
};
