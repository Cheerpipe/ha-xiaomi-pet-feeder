/** The card: reads the feeder and lets a layout draw it. */
import { html, LitElement, nothing, type PropertyValues } from "lit";
import { property, state } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { styleMap } from "lit/directives/style-map.js";
import {
  assertConfig,
  CARD_TYPE,
  EDITOR_TYPE,
  isShown,
  layoutOf,
  type FeederCardConfig,
} from "./config";
import { HoursReader } from "./consumption";
import { Dispenser } from "./dispenser";
import { entityIds, findFeeder, resolveEntities } from "./entities";
import { readFeeder, stateOf } from "./feeder";
import { hassChanged, loadForm, missingText } from "./ha/card";
import { computeCssColor } from "./ha/format";
import type {
  HomeAssistant,
  LovelaceCard,
  LovelaceGridOptions,
} from "./ha/types";
import { LAYOUT } from "./layouts";
import { gridOptions, isTall, naturalHeight } from "./size";
import { cardStyles } from "./styles";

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

  /** Goes up when something that isn't in `hass` has changed. */
  @state() private accessor _revision = 0;

  private readonly _dispenser = new Dispenser(this, () => this._changed());

  private readonly _hours = new HoursReader(() => this._changed());

  private _height = 0;

  private readonly _resize = new ResizeObserver(() => {
    const before = this._tall;
    this._height = this.clientHeight;
    if (this._tall !== before) this._changed();
  });

  /** In a sections view the rows decide the height, unless they are `auto`. */
  private get _fixedHeight(): boolean {
    return (
      this.layout === "grid" && this._config?.grid_options?.rows !== "auto"
    );
  }

  /** Only a height that doesn't depend on the content can have some to spare. */
  private get _tall(): boolean {
    return (
      this._fixedHeight &&
      this._config !== undefined &&
      isTall(this._config, this._height)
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
    return hassChanged(
      previous,
      hass,
      entityIds(resolveEntities(hass, config)),
    );
  }

  protected override willUpdate(): void {
    const { hass, _config: config } = this;
    if (!hass || !config) return;
    const entities = resolveEntities(hass, config);
    this._dispenser.settle(stateOf(hass, entities.portions));
    if (isShown(config, "graph")) this._hours.update(hass, entities);
  }

  protected override render() {
    const { hass, _config: config } = this;
    if (!hass || !config) return nothing;
    const feeder = readFeeder(hass, config);
    if (!feeder) {
      const ids = entityIds(resolveEntities(hass, config));
      return html`
        <hui-warning>${missingText(hass, config.device, ids)}</hui-warning>
      `;
    }
    const { alert, dispensing, unavailable, entities } = feeder;
    const layout = layoutOf(config);
    const fixedHeight = this._fixedHeight;
    const tall = this._tall;
    return html`
      <ha-card
        role="group"
        aria-label=${feeder.name}
        class=${classMap({
          [layout]: true,
          plain: config.appearance === "plain",
          "fixed-height": fixedHeight,
          tall,
          "has-day": isShown(config, "plan") || isShown(config, "meals"),
          alert: Boolean(alert),
          error: alert?.severity === "error",
          dispensing,
          unavailable,
        })}
        style=${styleMap({
          "--feeder-color": config.color
            ? computeCssColor(config.color)
            : undefined,
        })}
      >
        ${LAYOUT[layout].render({
          host: this,
          hass,
          config,
          feeder,
          portions: isShown(config, "portions")
            ? this._dispenser.read(stateOf(hass, entities.portions))
            : undefined,
          dispenser: this._dispenser,
          hours: this._hours.hours,
          fixedHeight,
          naturalHeight: naturalHeight(config),
          tall,
        })}
      </ha-card>
    `;
  }

  private _changed(): void {
    this._revision += 1;
  }
}

if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, XiaomiPetFeederCard);
}
