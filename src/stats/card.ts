/** The statistics card: what the pet ate each day, and the feeder's state. */
import { html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { findFeeder } from "../entities";
import { readFeeder, stateOf } from "../feeder";
import { hassChanged, loadForm, missingText } from "../ha/card";
import { computeCssColor } from "../ha/format";
import type {
  HomeAssistant,
  LovelaceCard,
  LovelaceGridOptions,
} from "../ha/types";
import { baseStyles } from "../pieces/base";
import { headerStyles } from "../pieces/header";
import { metricsStyles } from "../pieces/metrics";
import { sensorStyles } from "../pieces/sensor";
import {
  assertStatsConfig,
  daysOf,
  showsStat,
  STATS_CARD_TYPE,
  STATS_EDITOR_TYPE,
  statsEntities,
  statsEntityIds,
  statsMain,
  type StatsCardConfig,
} from "./config";
import { DaysReader } from "./days";
import { renderStats, statsStyles } from "./render";
import { isTallStats, statsGridOptions } from "./size";
import type { Width } from "./view";

const widthOf = (pixels: number): Width =>
  pixels >= 300 || !pixels ? "wide" : pixels > 240 ? "narrow" : "tiny";

export class XiaomiPetFeederStatsCard
  extends LitElement
  implements LovelaceCard
{
  static override styles = [
    baseStyles,
    headerStyles,
    metricsStyles,
    sensorStyles,
    ...statsStyles,
  ];

  static async getConfigElement(): Promise<HTMLElement> {
    await loadForm();
    return document.createElement(STATS_EDITOR_TYPE);
  }

  static getStubConfig(hass: HomeAssistant): Partial<StatsCardConfig> {
    const device = findFeeder(hass);
    return device ? { device } : { entities: {} };
  }

  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  /** Set by `hui-card`: `grid` in a sections view. */
  @property({ attribute: false }) accessor layout: string | undefined;

  // UIX reads the card's `uix` options from here.
  @state() accessor _config: StatsCardConfig | undefined;

  /** Goes up when something that isn't in `hass` has changed. */
  @state() private accessor _revision = 0;

  /** The period chosen in the card, if it can be, until it is loaded again. */
  @state() private accessor _days: number | undefined;

  /** The day chosen in the graph; today if there is none. */
  @state() private accessor _date: string | undefined;

  @state() private accessor _width: Width = "wide";

  @state() private accessor _tall = false;

  private readonly _reader = new DaysReader(() => {
    this._revision += 1;
  });

  private readonly _resize = new ResizeObserver(() => this._measure());

  /** In a sections view the rows decide the height, unless they are `auto`. */
  private get _fixedHeight(): boolean {
    return (
      this.layout === "grid" && this._config?.grid_options?.rows !== "auto"
    );
  }

  override connectedCallback(): void {
    super.connectedCallback();
    this._resize.observe(this);
  }

  override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._resize.disconnect();
  }

  setConfig(config: StatsCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    assertStatsConfig(config);
    if (this._config && daysOf(this._config) !== daysOf(config)) {
      this._days = undefined;
      this._date = undefined;
    }
    this._config = config;
  }

  getCardSize(): number {
    return this._config ? Number(statsGridOptions(this._config).rows) : 6;
  }

  getGridOptions(): LovelaceGridOptions {
    return this._config ? statsGridOptions(this._config) : {};
  }

  protected override shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size > 1 || !changed.has("hass")) return true;
    const previous = changed.get("hass") as HomeAssistant | undefined;
    const { hass, _config: config } = this;
    if (!previous || !hass || !config) return true;
    return hassChanged(
      previous,
      hass,
      statsEntityIds(statsEntities(hass, config)),
    );
  }

  protected override willUpdate(changed: PropertyValues): void {
    const { hass, _config: config } = this;
    if (!hass || !config) return;
    this._reader.update(hass, stateOf(hass, statsEntities(hass, config).eaten));
    if (changed.has("layout") || changed.has("_config")) this._measure();
  }

  protected override render() {
    const { hass, _config: config } = this;
    if (!hass || !config) return nothing;
    const entities = statsEntities(hass, config);
    const feeder = readFeeder(hass, config, entities, statsMain(entities));
    if (!feeder) {
      const ids = statsEntityIds(entities);
      return html`
        <hui-warning>${missingText(hass, config.device, ids)}</hui-warning>
      `;
    }
    const { alert, unavailable } = feeder;
    const days = this._reader.last(
      (showsStat(config, "days_control") && this._days) || daysOf(config),
    );
    const selected =
      days.find(({ date }) => date === this._date) ?? days[days.length - 1];
    const color = config.color && computeCssColor(config.color);
    return html`
      <ha-card
        role="group"
        aria-label=${feeder.name}
        class=${classMap({
          stats: true,
          plain: config.appearance === "plain",
          "fixed-height": this._fixedHeight,
          tall: this._tall,
          alert: Boolean(alert),
          error: alert?.severity === "error",
          unavailable,
        })}
        style=${color ? `--feeder-color:${color}` : ""}
      >
        ${renderStats({
          host: this,
          hass,
          config,
          feeder,
          entities,
          days,
          loading: this._reader.loading,
          selected,
          select: (date) => {
            // Today is no date, so that the card follows it after midnight.
            this._date = date === days.at(-1)?.date ? undefined : date;
          },
          setDays: (count) => {
            this._days = count;
          },
          width: this._width,
        })}
      </ha-card>
    `;
  }

  private _measure(): void {
    const { clientWidth, clientHeight, _config: config } = this;
    this._width = widthOf(clientWidth);
    this._tall =
      this._fixedHeight &&
      config !== undefined &&
      isTallStats(config, clientHeight);
  }
}

if (!customElements.get(STATS_CARD_TYPE)) {
  customElements.define(STATS_CARD_TYPE, XiaomiPetFeederStatsCard);
}
