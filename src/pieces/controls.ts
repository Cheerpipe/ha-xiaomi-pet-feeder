/** The portions, with the control of the options, and the feed button. */
import { mdiMinus, mdiPlus } from "@mdi/js";
import { css, html, nothing } from "lit";
import { portionsControlOf } from "../config";
import type { ActionResult } from "../dispenser";
import {
  GRAMS_PER_PORTION,
  portionOptions,
  stateOf,
  type Portions,
} from "../feeder";
import { isOurs, stateParts } from "../readings";
import { shows, text, type View } from "../view";

export interface ControlsOptions {
  /** A line with the amount above the select or the slider. */
  legend?: boolean;
  /** The round buttons of the native thermostat, instead of the bar. */
  stepper?: boolean;
  /** The weight in the feed button, when nothing else has room for it. */
  weight?: boolean;
}

/** Only the integration's portions have a known weight. */
const gramsOf = (
  view: View,
  { stateObj, value }: Portions,
): string | undefined =>
  isOurs(view, stateObj)
    ? text(view, "card.grams", { grams: value * GRAMS_PER_PORTION })
    : undefined;

/** The unit in the user's language; singular where the card knows how. */
const unitOf = (
  view: View,
  { stateObj, value }: Portions,
): string | undefined =>
  isOurs(view, stateObj)
    ? text(view, value === 1 ? "card.portion" : "card.portions_unit")
    : stateParts(view, stateObj).unit;

const renderStepper = (view: View, portions: Portions) => {
  const { hass, dispenser } = view;
  const { value, min, max, stateObj } = portions;
  const disabled = stateObj.state === "unavailable";
  const button = (direction: 1 | -1) => html`
    <ha-outlined-icon-button
      .label=${hass.localize(
        `ui.components.number-buttons.${direction > 0 ? "increment" : "decrement"}`,
      )}
      .disabled=${disabled || (direction > 0 ? value >= max : value <= min)}
      @click=${() => dispenser.step(portions, direction)}
    >
      <ha-svg-icon .path=${direction > 0 ? mdiPlus : mdiMinus}></ha-svg-icon>
    </ha-outlined-icon-button>
  `;
  const grams = gramsOf(view, portions);
  return html`
    <div class="portions">
      <div class="stepper">
        ${button(-1)}
        <div class="amount" aria-live="polite">
          ${value} ${unitOf(view, portions)}
          ${grams ? html`<small>${grams}</small>` : nothing}
        </div>
        ${button(1)}
      </div>
    </div>
  `;
};

const renderPortions = (
  view: View,
  { legend: hasLegend, stepper }: ControlsOptions,
) => {
  const { hass, portions, dispenser } = view;
  if (!portions) return nothing;
  const control = portionsControlOf(view.config);
  if (control === "buttons" && stepper) return renderStepper(view, portions);

  const { value, min, max, step, stateObj } = portions;
  const disabled = stateObj.state === "unavailable";
  const label = text(view, "card.portions");
  const unit = unitOf(view, portions);
  const amount = [value, unit].filter(Boolean).join(" ");
  const grams = gramsOf(view, portions);
  const legend = control === "slider" ? [amount, grams] : [grams];
  const changed = (ev: CustomEvent<{ value?: number | string }>) => {
    ev.stopPropagation();
    if (ev.detail.value !== undefined) {
      dispenser.choose(Number(ev.detail.value));
    }
  };
  return html`
    <div class="portions">
      ${
        hasLegend && control !== "buttons"
          ? html`
              <div class="legend">
                <span>${label}</span>
                <span>${legend.filter(Boolean).join(" · ")}</span>
              </div>
            `
          : nothing
      }
      ${
        control === "buttons"
          ? html`
              <ha-control-number-buttons
                .label=${label}
                .value=${value}
                .min=${min}
                .max=${max}
                .step=${step}
                .unit=${unit}
                .locale=${hass.locale}
                .disabled=${disabled}
                @value-changed=${changed}
              ></ha-control-number-buttons>
            `
          : control === "slider"
            ? html`
                <ha-control-slider
                  show-handle
                  .label=${label}
                  .value=${value}
                  .min=${min}
                  .max=${max}
                  .step=${step}
                  .unit=${unit}
                  .locale=${hass.locale}
                  .disabled=${disabled}
                  @value-changed=${changed}
                ></ha-control-slider>
              `
            : html`
                <ha-control-select
                  .label=${label}
                  .value=${String(value)}
                  .options=${portionOptions(portions).map((option) => ({
                    value: String(option),
                    label: String(option),
                  }))}
                  .disabled=${disabled}
                  @value-changed=${changed}
                ></ha-control-select>
              `
      }
    </div>
  `;
};

const renderFeed = (view: View, { legend, weight }: ControlsOptions) => {
  const { hass, config, feeder, portions, dispenser } = view;
  const stateObj = stateOf(hass, feeder.entities.feed);
  if (!stateObj || !shows(view, "feed")) return nothing;
  // Without a legend, nothing else says the amount of a slider.
  const amount =
    portionsControlOf(config) === "slider" && !legend ? portions : undefined;
  const grams =
    weight && portions && portionsControlOf(config) === "buttons"
      ? gramsOf(view, portions)
      : undefined;
  const feed = (ev: Event) => {
    ev.stopPropagation();
    const button = ev.currentTarget as HTMLElement;
    dispenser.feed(button.querySelector<ActionResult>("ha-action-result"));
  };
  return html`
    <ha-control-button
      class="feed"
      .disabled=${stateObj.state === "unavailable" || feeder.dispensing}
      @click=${feed}
    >
      <ha-action-result>
        <span class="label">
          <ha-state-icon .stateObj=${stateObj}></ha-state-icon>
          ${config.action_name || text(view, "card.feed")}${
            amount ? ` (${amount.value})` : nothing
          }
          ${grams ? html`<small>${grams}</small>` : nothing}
        </span>
      </ha-action-result>
    </ha-control-button>
  `;
};

export const renderControls = (view: View, options: ControlsOptions = {}) => {
  const portions = renderPortions(view, options);
  const feed = renderFeed(view, options);
  return portions === nothing && feed === nothing
    ? nothing
    : html`<div class="controls">${portions}${feed}</div>`;
};

export const controlsStyles = css`
  @layer feeder {
    .portions > *:not(.legend),
    .feed {
      pointer-events: auto;
    }
    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .controls > * {
      flex: 1 1 130px;
      min-width: 0;
    }
    ha-control-number-buttons {
      --control-number-buttons-border-radius: var(--feature-border-radius);
      --control-number-buttons-focus-color: var(--feature-color);
    }
    ha-control-select {
      --control-select-color: var(--feature-color);
      --control-select-padding: 0;
      --control-select-thickness: var(--feature-height);
      --control-select-border-radius: var(--feature-border-radius);
      --control-select-button-border-radius: var(--feature-border-radius);
    }
    ha-control-slider {
      --control-slider-color: var(--feature-color);
      --control-slider-background: var(--feature-color);
      --control-slider-background-opacity: 0.2;
      --control-slider-thickness: var(--feature-height);
      --control-slider-border-radius: var(--feature-border-radius);
    }
    .feed {
      width: auto;
      height: var(--feature-height);
      --control-button-border-radius: var(--feature-border-radius);
      --control-button-focus-color: var(--feature-color);
      --control-button-background-color: var(
        --feeder-button-color,
        var(--feature-color)
      );
    }
    .feed .label {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-width: 0;
      white-space: nowrap;
    }
    /* Without room for the weight, it wraps to a line that isn't seen. */
    .feed .label:has(small) {
      flex-wrap: wrap;
      height: 20px;
      line-height: 20px;
      overflow: hidden;
    }
    .feed:has(small) {
      --control-button-padding: 8px 4px;
    }
    .feed .label small {
      font-size: var(--ha-font-size-s);
      font-weight: var(--ha-font-weight-normal);
      color: var(--secondary-text-color);
    }
    .feed ha-state-icon {
      color: var(--feeder-button-color, var(--feature-color));
    }
    .feed[disabled] ha-state-icon {
      color: inherit;
    }

    .stepper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }
    .stepper ha-outlined-icon-button {
      --ha-icon-button-size: 48px;
    }
    .stepper .amount {
      min-width: 104px;
      text-align: center;
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      font-weight: var(--ha-font-weight-medium);
    }
    .stepper .amount small {
      display: block;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      font-weight: var(--ha-font-weight-normal);
      color: var(--secondary-text-color);
    }
    @container (max-width: 240px) {
      .stepper {
        justify-content: space-between;
        gap: 0;
      }
      .stepper ha-outlined-icon-button {
        --ha-icon-button-size: 36px;
      }
      .stepper .amount {
        min-width: 0;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
        white-space: nowrap;
      }
    }
  }
`;
