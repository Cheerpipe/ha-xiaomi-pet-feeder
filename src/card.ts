import { mdiExclamationThick, mdiMinus, mdiPlus } from "@mdi/js";
import { html, LitElement, nothing, type PropertyValues } from "lit";
import { property, query, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import {
  assertConfig,
  CARD_TYPE,
  DOMAIN,
  EDITOR_TYPE,
  isShown,
  layoutOf,
  portionsControlOf,
  type Element,
  type FeederCardConfig,
  type FeederEntities,
} from "./config";
import { DAY_ICONS, dayEntries } from "./day";
import { fetchHours, hoursFromLog, type Hours } from "./consumption";
import {
  computeDomain,
  entityIds,
  findFeeder,
  isUsable,
  mainEntity,
  resolveEntities,
} from "./entities";
import {
  feedAction,
  findAlert,
  formatNextFeeding,
  goalPercent,
  GRAMS_PER_PORTION,
  isDispensing,
  portionOptions,
  readGoal,
  readPortions,
  stateOf,
  type Alert,
  type Portions,
} from "./feeder";
import {
  actionHandler,
  hasAction,
  runAction,
  showMoreInfo,
  type Gesture,
} from "./ha/actions";
import { fireEvent } from "./ha/fire-event";
import {
  computeCssColor,
  formatHour,
  formatPercent,
  formatTime,
} from "./ha/format";
import type {
  HassEntity,
  HomeAssistant,
  LovelaceCard,
  LovelaceGridOptions,
} from "./ha/types";
import { localize, type TranslationKey } from "./localize/localize";
import { gridOptions, rowsHeight } from "./size";
import { cardStyles } from "./styles";

type ActionEvent = CustomEvent<{ action: Gesture }>;
type ValueEvent = CustomEvent<{ value?: number | string }>;

interface ActionResult extends HTMLElement {
  readonly busy: boolean;
  run(action: Promise<unknown>): Promise<void>;
}

/** What one drawing of the card needs, read once from Home Assistant. */
interface Feeder {
  entities: FeederEntities;
  main: HassEntity;
  name: string;
  alert?: Alert;
  dispensing: boolean;
  unavailable: boolean;
  /** Alert, dispensing or unavailable: shown before anything else. */
  notice?: string;
  next?: string;
}

/** Shown where a reading would be; the status says why there is none. */
const NO_VALUE = "—";

/** How long the entity has to take a new amount of portions. */
const SETTLE_TIME = 2000;

const HASS_KEYS = [
  "entities",
  "devices",
  "locale",
  "localize",
  "formatEntityState",
  "formatEntityStateToParts",
  "formatEntityName",
] as const;

/** The editor is an `ha-form`, which Home Assistant loads with its editors. */
const loadForm = async (): Promise<void> => {
  if (customElements.get("ha-form")) return;
  await window.loadCardHelpers?.();
  const tile = customElements.get("hui-tile-card") as
    { getConfigElement?: () => Promise<unknown> } | undefined;
  await tile?.getConfigElement?.();
};

export class XiaomiPetFeederCard extends LitElement implements LovelaceCard {
  static override styles = cardStyles;

  static async getConfigElement(): Promise<HTMLElement> {
    await loadForm();
    return document.createElement(EDITOR_TYPE);
  }

  static getStubConfig(hass: HomeAssistant): Partial<FeederCardConfig> {
    const device = findFeeder(hass);
    return device
      ? { layout: "tile", device }
      : { layout: "tile", entities: {} };
  }

  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  /** Set by `hui-card`: `grid` in a sections view. */
  @property({ attribute: false }) accessor layout: string | undefined;

  // UIX reads the card's `uix` options from here.
  @state() accessor _config: FeederCardConfig | undefined;

  /** The amount just chosen, until the entity has it. */
  @state() private accessor _chosen: number | undefined;

  @state() private accessor _hours: Hours | undefined;

  @query("ha-action-result") private accessor _result!: ActionResult | null;

  private _saving: Promise<unknown> = Promise.resolve();

  private _hoursSource: unknown;

  setConfig(config: FeederCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    assertConfig(config);
    this._config = config;
  }

  getCardSize(): number {
    return this._config ? Number(gridOptions(this._config).rows) : 2;
  }

  getGridOptions(): LovelaceGridOptions {
    return this._config ? gridOptions(this._config) : {};
  }

  protected override shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const previous = changed.get("hass") as HomeAssistant | undefined;
    const { hass, _config: config } = this;
    if (!previous || !hass || !config) return true;
    return (
      HASS_KEYS.some((key) => previous[key] !== hass[key]) ||
      entityIds(resolveEntities(hass, config)).some(
        (id) => previous.states[id] !== hass.states[id],
      )
    );
  }

  protected override willUpdate(): void {
    const { hass, _config: config } = this;
    if (!hass || !config) return;
    const entities = resolveEntities(hass, config);
    if (Number(stateOf(hass, entities.portions)?.state) === this._chosen) {
      this._chosen = undefined;
    }
    if (isShown(config, "graph")) this._updateHours(hass, entities);
  }

  private _updateHours(hass: HomeAssistant, entities: FeederEntities): void {
    const log = stateOf(hass, entities.log);
    const eaten = stateOf(hass, entities.eaten);
    const source = Array.isArray(log?.attributes.records) ? log : eaten;
    if (source === this._hoursSource) return;
    this._hoursSource = source;
    const fromLog = hoursFromLog(source, hass.config.time_zone);
    if (fromLog || !source) {
      this._hours = fromLog;
      return;
    }
    fetchHours(hass, source.entity_id).then(
      (hours) => {
        if (this._hoursSource === source) this._hours = hours;
      },
      // Without the history integration the graph stays empty.
      () => undefined,
    );
  }

  private _text(key: TranslationKey, values?: Record<string, string | number>) {
    return localize(this.hass, key, values);
  }

  /** In a sections view the rows decide the height, unless they are `auto`. */
  private get _fixedHeight(): boolean {
    return (
      this.layout === "grid" && this._config!.grid_options?.rows !== "auto"
    );
  }

  private _shows(element: Element): boolean {
    return isShown(this._config!, element);
  }

  private _readFeeder(): Feeder | undefined {
    const hass = this.hass!;
    const config = this._config!;
    const entities = resolveEntities(hass, config);
    const main = stateOf(hass, mainEntity(entities));
    if (!main) return undefined;
    const alert = findAlert(hass, entities);
    const dispensing = !alert && isDispensing(hass, entities);
    const unavailable = main.state === "unavailable";
    return {
      entities,
      main,
      name:
        hass.formatEntityName(main, config.name ?? { type: "device" }) ||
        hass.formatEntityName(main),
      alert,
      dispensing,
      unavailable,
      notice:
        alert?.text ??
        (dispensing || unavailable ? hass.formatEntityState(main) : undefined),
      next: formatNextFeeding(hass, stateOf(hass, entities.next)),
    };
  }

  protected override render() {
    if (!this.hass || !this._config) return nothing;
    const feeder = this._readFeeder();
    if (!feeder) return this._renderMissing();
    const layout = layoutOf(this._config);
    const { alert, dispensing, unavailable } = feeder;
    const { color } = this._config;
    return html`
      <ha-card
        role="group"
        aria-label=${feeder.name}
        class=${classMap({
          [layout]: true,
          plain: this._config.appearance === "plain",
          "fixed-height": this._fixedHeight,
          "has-day": this._shows("plan") || this._shows("meals"),
          alert: Boolean(alert),
          error: alert?.severity === "error",
          dispensing,
          unavailable,
        })}
        style=${styleMap({
          "--feeder-color": color ? computeCssColor(color) : undefined,
        })}
      >
        ${
          ["tile", "overview", "day"].includes(layout)
            ? this._renderTile(feeder)
            : html`
                ${this._renderBackground(feeder)}
                ${
                  layout === "dial"
                    ? this._renderDial(feeder)
                    : this._renderGraph(feeder)
                }
              `
        }
      </ha-card>
    `;
  }

  private _renderMissing() {
    const hass = this.hass!;
    const config = this._config!;
    let text = this._text("card.no_feeder");
    if (hass.config.state === "NOT_RUNNING") {
      text = hass.localize("ui.panel.lovelace.warning.starting");
    } else if (entityIds(resolveEntities(hass, config)).length) {
      text = hass.localize("ui.card.common.entity_not_found");
    } else if (config.device && !hass.devices[config.device]) {
      text = this._text("card.device_not_found");
    }
    return html`<hui-warning>${text}</hui-warning>`;
  }

  // ------------------------------------------------------ Actions

  private _cardAction = (ev: ActionEvent) => {
    const { tap_action, hold_action, double_tap_action } = this._config!;
    this._runAction(ev, { tap_action, hold_action, double_tap_action });
  };

  private _iconAction = (ev: ActionEvent) => {
    const config = this._config!;
    ev.stopPropagation();
    // Like the tile: a tap the icon has no action for belongs to the card.
    if (ev.detail.action === "tap" && !hasAction(config.icon_tap_action)) {
      this._cardAction(ev);
      return;
    }
    this._runAction(ev, {
      tap_action: config.icon_tap_action,
      hold_action: config.icon_hold_action,
      double_tap_action: config.icon_double_tap_action,
    });
  };

  private _runAction(ev: ActionEvent, actions: object) {
    const entity = mainEntity(resolveEntities(this.hass!, this._config!));
    runAction(this, { entity, ...actions }, ev.detail.action);
  }

  private get _interactive(): boolean {
    const { tap_action, hold_action, double_tap_action } = this._config!;
    return (
      !tap_action ||
      [tap_action, hold_action, double_tap_action].some(hasAction)
    );
  }

  private get _gestures() {
    return {
      hasHold: hasAction(this._config!.hold_action),
      hasDoubleClick: hasAction(this._config!.double_tap_action),
    };
  }

  private _moreInfo(entityId: string) {
    return (ev: Event) => {
      ev.stopPropagation();
      showMoreInfo(this, entityId);
    };
  }

  private _renderBackground({ name }: Feeder) {
    if (!this._interactive) return nothing;
    return html`
      <div
        class="background"
        role="button"
        tabindex="0"
        aria-label=${name}
        @action=${this._cardAction}
        ${actionHandler(this._gestures)}
      >
        <ha-ripple></ha-ripple>
      </div>
    `;
  }

  // ------------------------------------------------------ Shared pieces

  /** An entity's state, unless its element is hidden or it has none. */
  private _reading(
    element: "bowl" | "eaten" | "progress",
    { entities }: Feeder,
  ): { stateObj: HassEntity; text: string } | undefined {
    const stateObj = stateOf(this.hass!, entities[element]);
    if (!stateObj || !this._shows(element)) return undefined;
    return {
      stateObj,
      text: isUsable(stateObj)
        ? this.hass!.formatEntityState(stateObj)
        : NO_VALUE,
    };
  }

  private _parts(stateObj: HassEntity): { value: string; unit?: string } {
    if (!isUsable(stateObj)) return { value: NO_VALUE };
    const parts = this.hass!.formatEntityStateToParts(stateObj);
    const join = (type: string) =>
      parts
        .filter((part) => part.type === type)
        .map((part) => part.value)
        .join("");
    return { value: join("value"), unit: join("unit") || undefined };
  }

  /** The goal of the day, if there is one and the card shows it. */
  private _goal({ entities }: Feeder): HassEntity | undefined {
    const stateObj = stateOf(this.hass!, entities.goal);
    return this._shows("goal") && readGoal(stateObj) ? stateObj : undefined;
  }

  /** Food eaten today, with the goal next to it: "31 of 40 g". */
  private _eatenOfGoal(eaten: HassEntity, feeder: Feeder): string {
    const goal = isUsable(eaten) ? this._goal(feeder) : undefined;
    if (!goal) return this.hass!.formatEntityState(eaten);
    const sameUnit =
      eaten.attributes.unit_of_measurement ===
      goal.attributes.unit_of_measurement;
    return this._text("card.of_goal", {
      value: sameUnit
        ? this._parts(eaten).value
        : this.hass!.formatEntityState(eaten),
      goal: this.hass!.formatEntityState(goal),
    });
  }

  /** "Eaten today", or "Eaten of 40 g" when there is a goal. */
  private _eatenLabel(feeder: Feeder): string {
    const goal = this._goal(feeder);
    return goal
      ? this._text("label.eaten_of", {
          goal: this.hass!.formatEntityState(goal),
        })
      : this._text("label.eaten");
  }

  /** What the dial measures; without a goal, the schedule. */
  private _dialValue({ entities }: Feeder): {
    label: string;
    text: string;
    value?: number;
  } {
    const hass = this.hass!;
    const goal =
      this._config!.dial_value === "progress"
        ? undefined
        : goalPercent(
            stateOf(hass, entities.eaten),
            stateOf(hass, entities.goal),
          );
    if (goal !== undefined) {
      return {
        label: this._text("label.goal"),
        text: this._text("card.goal_percent", {
          value: formatPercent(hass, goal),
        }),
        value: goal,
      };
    }
    const label = this._text("label.progress");
    const progress = stateOf(hass, entities.progress);
    return isUsable(progress)
      ? {
          label,
          text: `${label} ${hass.formatEntityState(progress)}`,
          value: Number(progress.state),
        }
      : { label, text: `${label} ${NO_VALUE}` };
  }

  /** The status in a line: what needs attention, or what comes next. */
  private _statusLine({ notice, next, main, entities }: Feeder) {
    if (notice && this._shows("state")) return notice;
    if (next && this._shows("next")) {
      return this._text("card.next_feeding", { time: next });
    }
    return this._shows("state") && entities.status
      ? this.hass!.formatEntityState(main)
      : undefined;
  }

  private _tileLine(feeder: Feeder): string | undefined {
    const { notice, next, unavailable } = feeder;
    const parts: string[] = [];
    if (notice && this._shows("state")) parts.push(notice);
    if (!unavailable) {
      const readings = [
        ["bowl", "card.in_bowl"],
        ["eaten", "card.eaten_today"],
        ["progress", "card.progress"],
      ] as const;
      for (const [element, key] of readings) {
        const reading = this._reading(element, feeder);
        if (!reading) continue;
        const value =
          element === "eaten" && isUsable(reading.stateObj)
            ? this._eatenOfGoal(reading.stateObj, feeder)
            : reading.text;
        parts.push(this._text(key, { value }));
      }
      if (next && this._shows("next")) {
        parts.push(this._text("card.next_feeding", { time: next }));
      }
    }
    return parts.length ? parts.join(" · ") : this._statusLine(feeder);
  }

  /** Helpers and templates often have no icon that says "bowl". */
  private _bowlIcon(stateObj: HassEntity | undefined): string | undefined {
    if (!stateObj || this._isOurs(stateObj)) return undefined;
    const icon = this.hass!.entities[stateObj.entity_id]?.icon;
    return icon ?? stateObj.attributes.icon ?? "mdi:bowl-mix";
  }

  /** The icon of what is happening; otherwise the chosen one. */
  private _renderIcon({ entities, main, alert, dispensing }: Feeder) {
    const busy = alert || dispensing;
    const stateObj = stateOf(this.hass!, entities.bowl) ?? main;
    return html`
      <ha-state-icon
        slot="icon"
        class="icon"
        .icon=${
          busy ? undefined : (this._config!.icon ?? this._bowlIcon(stateObj))
        }
        .stateObj=${alert?.stateObj ?? (dispensing ? main : stateObj)}
      ></ha-state-icon>
    `;
  }

  // ------------------------------------------------------ Portions and feed

  private _portions({ entities }: Feeder): Portions | undefined {
    if (!this._shows("portions")) return undefined;
    const portions = readPortions(stateOf(this.hass!, entities.portions));
    return portions && { ...portions, value: this._chosen ?? portions.value };
  }

  private _isOurs(stateObj: HassEntity): boolean {
    return this.hass!.entities[stateObj.entity_id]?.platform === DOMAIN;
  }

  /** Only the integration's portions have a known weight. */
  private _grams({ stateObj, value }: Portions): string | undefined {
    return this._isOurs(stateObj)
      ? this._text("card.grams", { grams: value * GRAMS_PER_PORTION })
      : undefined;
  }

  /** The unit in the user's language; singular where the card knows how. */
  private _portionsUnit({ stateObj, value }: Portions): string | undefined {
    return this._isOurs(stateObj)
      ? this._text(value === 1 ? "card.portion" : "card.portions_unit")
      : this._parts(stateObj).unit;
  }

  private _portionsChanged = (ev: ValueEvent) => {
    ev.stopPropagation();
    if (ev.detail.value !== undefined) this._choose(Number(ev.detail.value));
  };

  private _choose(value: number) {
    const hass = this.hass!;
    const { portions } = resolveEntities(hass, this._config!);
    if (!portions) return;
    this._chosen = value;
    const saving = hass.callService(
      computeDomain(portions),
      "set_value",
      { value },
      { entity_id: portions },
    );
    this._saving = saving;
    saving.then(
      // The entity decides in the end, even if it took another value.
      () => window.setTimeout(() => this._forgetChosen(saving), SETTLE_TIME),
      () => this._forgetChosen(saving),
    );
  }

  /** Back to the entity's amount, unless a newer one is being saved. */
  private _forgetChosen(saving: Promise<unknown>) {
    if (this._saving !== saving) return;
    this._chosen = undefined;
    this._saving = Promise.resolve();
  }

  private _step(portions: Portions, direction: 1 | -1) {
    return () => {
      const { value, min, max, step } = portions;
      fireEvent(this, "haptic", "light");
      this._choose(Math.min(max, Math.max(min, value + direction * step)));
    };
  }

  private _feed = (ev: Event) => {
    ev.stopPropagation();
    const hass = this.hass!;
    const { feed } = resolveEntities(hass, this._config!);
    if (!feed || !this._result || this._result.busy) return;
    const { domain, service } = feedAction(feed);
    fireEvent(this, "haptic", "light");
    // The button gives the chosen amount, so it has to be saved first.
    this._result.run(
      this._saving.then(() =>
        hass.callService(domain, service, {}, { entity_id: feed }),
      ),
    );
  };

  private _renderPortions(feeder: Feeder) {
    const portions = this._portions(feeder);
    if (!portions) return nothing;
    const { value, min, max, step, stateObj } = portions;
    const control = portionsControlOf(this._config!);
    const layout = layoutOf(this._config!);
    const disabled = stateObj.state === "unavailable";
    const label = this._text("card.portions");

    if (control === "buttons" && layout === "dial") {
      return this._renderStepper(portions, disabled);
    }
    const unit = this._portionsUnit(portions);
    const amount = [value, unit].filter(Boolean).join(" ");
    const grams = this._grams(portions);
    const legend = control === "slider" ? [amount, grams] : [grams];
    return html`
      <div class="portions">
        ${
          control !== "buttons" && (layout === "overview" || layout === "dial")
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
                  .locale=${this.hass!.locale}
                  .disabled=${disabled}
                  @value-changed=${this._portionsChanged}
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
                    .locale=${this.hass!.locale}
                    .disabled=${disabled}
                    @value-changed=${this._portionsChanged}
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
                    @value-changed=${this._portionsChanged}
                  ></ha-control-select>
                `
        }
      </div>
    `;
  }

  /** The round buttons under the native thermostat. */
  private _renderStepper(portions: Portions, disabled: boolean) {
    const { value, min, max } = portions;
    const button = (direction: 1 | -1) => html`
      <ha-outlined-icon-button
        .label=${this.hass!.localize(
          `ui.components.number-buttons.${direction > 0 ? "increment" : "decrement"}`,
        )}
        .disabled=${disabled || (direction > 0 ? value >= max : value <= min)}
        @click=${this._step(portions, direction)}
      >
        <ha-svg-icon .path=${direction > 0 ? mdiPlus : mdiMinus}></ha-svg-icon>
      </ha-outlined-icon-button>
    `;
    const grams = this._grams(portions);
    return html`
      <div class="portions">
        <div class="stepper">
          ${button(-1)}
          <div class="amount" aria-live="polite">
            ${value} ${this._portionsUnit(portions)}
            ${grams ? html`<small>${grams}</small>` : nothing}
          </div>
          ${button(1)}
        </div>
      </div>
    `;
  }

  private _renderFeed(feeder: Feeder) {
    const stateObj = stateOf(this.hass!, feeder.entities.feed);
    if (!stateObj || !this._shows("feed")) return nothing;
    const text = this._config!.action_name || this._text("card.feed");
    // A slider has no number of its own next to the button.
    const portions =
      portionsControlOf(this._config!) === "slider" &&
      ["tile", "graph", "day"].includes(layoutOf(this._config!))
        ? this._portions(feeder)
        : undefined;
    return html`
      <ha-control-button
        class="feed"
        .disabled=${stateObj.state === "unavailable" || feeder.dispensing}
        @click=${this._feed}
      >
        <ha-action-result>
          <span class="label">
            <ha-state-icon .stateObj=${stateObj}></ha-state-icon>
            ${text}${portions ? ` (${portions.value})` : nothing}
          </span>
        </ha-action-result>
      </ha-control-button>
    `;
  }

  private _renderControls(feeder: Feeder) {
    const portions = this._renderPortions(feeder);
    const feed = this._renderFeed(feeder);
    return portions === nothing && feed === nothing
      ? nothing
      : html`<div class="controls">${portions}${feed}</div>`;
  }

  // ------------------------------------------------------ Layouts

  private _renderTile(feeder: Feeder) {
    const config = this._config!;
    const layout = layoutOf(config);
    const line =
      layout === "tile" ? this._tileLine(feeder) : this._statusLine(feeder);
    const name = this._shows("name") ? feeder.name : undefined;
    const icon = this._shows("icon");
    const body = html`
      ${layout === "tile" ? nothing : this._renderMetrics(feeder)}
      ${layout === "day" ? this._renderGoal(feeder) : nothing}
      ${this._renderDay(feeder)} ${this._renderControls(feeder)}
    `;
    if (!icon && !name && !line) {
      return html`<div class="content bare">${body}</div>`;
    }
    return html`
      <ha-tile-container
        style=${`--natural-height:${rowsHeight(gridOptions(config).rows as number)}px`}
        .fixedInfoHeight=${this._fixedHeight}
        .interactive=${this._interactive}
        .actionHandlerOptions=${this._gestures}
        @action=${this._cardAction}
      >
        ${
          icon
            ? html`
                <ha-tile-icon
                  slot="icon"
                  .interactive=${
                    !config.icon_tap_action ||
                    [
                      config.icon_tap_action,
                      config.icon_hold_action,
                      config.icon_double_tap_action,
                    ].some(hasAction)
                  }
                  .accessibleLabel=${feeder.name}
                  .actionHandlerOptions=${{
                    hasHold: hasAction(config.icon_hold_action),
                    hasDoubleClick: hasAction(config.icon_double_tap_action),
                  }}
                  @action=${this._iconAction}
                >
                  ${this._renderIcon(feeder)}
                  ${
                    feeder.alert
                      ? html`
                          <ha-tile-badge>
                            <ha-svg-icon
                              .path=${mdiExclamationThick}
                            ></ha-svg-icon>
                          </ha-tile-badge>
                        `
                      : nothing
                  }
                </ha-tile-icon>
              `
            : nothing
        }
        <ha-tile-info slot="info">
          ${name ? html`<span slot="primary">${name}</span>` : nothing}
          ${line ? html`<span slot="secondary">${line}</span>` : nothing}
        </ha-tile-info>
        <div slot="features" class="content">${body}</div>
      </ha-tile-container>
    `;
  }

  /** The goal as a bar, for the daily plan. */
  private _renderGoal(feeder: Feeder) {
    const goal = this._goal(feeder);
    const percent = goalPercent(
      stateOf(this.hass!, feeder.entities.eaten),
      goal,
    );
    if (!goal || percent === undefined) return nothing;
    const value = formatPercent(this.hass!, percent);
    return html`
      <button
        type="button"
        class="goal"
        @click=${this._moreInfo(goal.entity_id)}
      >
        <span class="legend">
          <span>${this._text("label.goal")}</span>
          <span>
            ${this._text("card.percent_of_goal", {
              value,
              goal: this.hass!.formatEntityState(goal),
            })}
          </span>
        </span>
        <span class="track">
          <span
            class="fill"
            style=${styleMap({ width: `${Math.min(100, percent)}%` })}
          ></span>
        </span>
      </button>
    `;
  }

  /** What was fed and eaten today, and what is still to come. */
  private _renderDay({ entities }: Feeder) {
    const plan = this._shows("plan");
    const meals = this._shows("meals");
    if (!plan && !meals) return nothing;
    const hass = this.hass!;
    const entries = dayEntries(hass, entities, { plan, meals });
    if (!entries.length) {
      return html`<p class="empty">${this._text("card.no_records")}</p>`;
    }
    return html`
      <div class="entries" style=${`--entries:${entries.length}`}>
        ${entries.map(({ kind, time, label, portions, grams, stateObj }) => {
          const amount =
            grams !== undefined
              ? `${grams} g`
              : portions
                ? `${portions} ${this._text(
                    portions === 1 ? "card.portion" : "card.portions_unit",
                  )}`
                : "";
          return html`
            <button
              type="button"
              class="entry ${kind}"
              title=${this._text(label)}
              @click=${this._moreInfo(stateObj.entity_id)}
            >
              <span class="time">${formatTime(hass, time)}</span>
              <ha-svg-icon .path=${DAY_ICONS[kind]}></ha-svg-icon>
              <span class="label">${this._text(label)}</span>
              <span class="value">${amount}</span>
            </button>
          `;
        })}
      </div>
    `;
  }

  private _renderMetrics(feeder: Feeder) {
    const metrics = (["bowl", "eaten", "progress"] as const).flatMap(
      (element) => {
        const reading = this._reading(element, feeder);
        return reading ? [{ element, ...reading }] : [];
      },
    );
    if (!metrics.length) return nothing;
    const layout = layoutOf(this._config!);
    return html`
      <div class="metrics">
        ${metrics.map(
          ({ element, stateObj, text }) => html`
            <button
              type="button"
              class="metric ${element}"
              @click=${this._moreInfo(stateObj.entity_id)}
            >
              <span class="value">${text}</span>
              <span class="label">
                ${
                  element === "eaten" && layout === "overview"
                    ? this._eatenLabel(feeder)
                    : this._text(`label.${element}`)
                }
              </span>
              <ha-ripple></ha-ripple>
            </button>
          `,
        )}
      </div>
    `;
  }

  private _renderBigNumber(stateObj: HassEntity) {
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
  }

  private _renderDial(feeder: Feeder) {
    const bowl = this._reading("bowl", feeder);
    const eaten = this._reading("eaten", feeder);
    const dial = this._dialValue(feeder);
    const primary = eaten ?? bowl;
    const line = this._statusLine(feeder);
    return html`
      <div class="content">
        ${
          this._shows("name")
            ? html`<p class="title">${feeder.name}</p>`
            : nothing
        }
        <div class="gauge-area">
          <div class="gauge">
            <ha-control-circular-slider
              readonly
              .label=${dial.label}
              .value=${dial.value && Math.min(100, dial.value)}
              .min=${0}
              .max=${100}
            ></ha-control-circular-slider>
            <div class="info">
              ${
                primary
                  ? html`
                      <p class="primary">
                        ${eaten ? this._eatenLabel(feeder) : this._text("label.bowl")}
                      </p>
                      ${this._renderBigNumber(primary.stateObj)}
                    `
                  : nothing
              }
              ${
                eaten && bowl
                  ? html`
                      <p class="secondary">
                        <ha-state-icon
                          .icon=${this._bowlIcon(bowl.stateObj)}
                          .stateObj=${bowl.stateObj}
                        ></ha-state-icon>
                        ${this._text("card.in_bowl", { value: bowl.text })}
                      </p>
                    `
                  : nothing
              }
            </div>
            ${
              this._shows("progress")
                ? html`<div class="foot">${dial.text}</div>`
                : nothing
            }
          </div>
        </div>
        ${line ? html`<p class="state-line">${line}</p>` : nothing}
        ${this._renderDay(feeder)} ${this._renderControls(feeder)}
      </div>
    `;
  }

  private _renderGraph(feeder: Feeder) {
    const eaten = this._reading("eaten", feeder);
    const reading = eaten && this._parts(eaten.stateObj);
    const goal = this._goal(feeder);
    const icon = this._shows("icon");
    const name = this._shows("name");
    return html`
      <div class="content">
        ${
          icon || name
            ? html`
                <div class="header">
                  ${
                    name
                      ? html`<span class="name">${feeder.name}</span>`
                      : nothing
                  }
                  ${icon ? this._renderIcon(feeder) : nothing}
                </div>
              `
            : nothing
        }
        ${
          reading
            ? html`
                <div class="reading">
                  ${reading.value}
                  <span class="unit">
                    ${this._text("card.eaten_today", {
                      value: goal
                        ? this._text("card.of_goal", {
                            value: "",
                            goal: this.hass!.formatEntityState(goal),
                          }).trim()
                        : (reading.unit ?? ""),
                    }).trim()}
                  </span>
                </div>
              `
            : nothing
        }
        ${this._shows("graph") ? this._renderChart(reading?.unit ?? "g") : nothing}
        ${this._renderRows(feeder)} ${this._renderDay(feeder)}
        ${this._renderControls(feeder)}
      </div>
    `;
  }

  private _renderChart(unit: string) {
    const hass = this.hass!;
    const hours = this._hours ?? [];
    const most = Math.max(...hours, 1);
    return html`
      <div class="chart">
        <div class="bars" role="img" aria-label=${this._text("label.eaten")}>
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
  }

  private _renderRows(feeder: Feeder) {
    const hass = this.hass!;
    const { entities, notice, next, alert } = feeder;
    const rows: {
      stateObj: HassEntity;
      label: string;
      text: string;
      icon?: string;
      alert?: boolean;
    }[] = [];
    for (const element of ["bowl", "progress"] as const) {
      const reading = this._reading(element, feeder);
      if (reading) {
        rows.push({
          ...reading,
          label: this._text(`label.${element}`),
          icon:
            element === "bowl" ? this._bowlIcon(reading.stateObj) : undefined,
        });
      }
    }
    const nextObj = stateOf(hass, entities.next);
    const showsNext = Boolean(next && nextObj && this._shows("next"));
    if (this._shows("state") && (notice || !showsNext)) {
      const stateObj = alert?.stateObj ?? stateOf(hass, entities.status);
      if (stateObj) {
        rows.push({
          stateObj,
          label: this._text("label.state"),
          text: notice ?? hass.formatEntityState(stateObj),
          alert: Boolean(alert),
        });
      }
    } else if (showsNext) {
      rows.push({
        stateObj: nextObj!,
        label: this._text("label.next"),
        text: next!,
      });
    }
    if (!rows.length) return nothing;
    return html`
      <div class="rows">
        ${rows.map(
          (row) => html`
            <button
              type="button"
              class=${classMap({ row: true, alert: Boolean(row.alert) })}
              @click=${this._moreInfo(row.stateObj.entity_id)}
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
  }
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, XiaomiPetFeederCard);
}
