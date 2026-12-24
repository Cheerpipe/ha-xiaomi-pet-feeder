/** Chooses the portions and feeds, in that order. */
import type { FeederCardConfig } from "./config";
import { computeDomain, resolveEntities } from "./entities";
import { feedAction, readPortions, type Portions } from "./feeder";
import { fireEvent } from "./ha/fire-event";
import type { HassEntity, HomeAssistant } from "./ha/types";

/** The card: read when something happens, to always use its latest `hass`. */
interface Host extends HTMLElement {
  hass: HomeAssistant | undefined;
  _config: FeederCardConfig | undefined;
}

export interface ActionResult extends HTMLElement {
  readonly busy: boolean;
  run(action: Promise<unknown>): Promise<void>;
}

/** How long the entity has to take a new amount of portions. */
const SETTLE_TIME = 2000;

export class Dispenser {
  /** The amount just chosen, until the entity has it. */
  private _chosen: number | undefined;

  private _saving: Promise<unknown> = Promise.resolve();

  private readonly _host: Host;

  private readonly _changed: () => void;

  constructor(host: Host, changed: () => void) {
    this._host = host;
    this._changed = changed;
  }

  read(stateObj: HassEntity | undefined): Portions | undefined {
    const portions = readPortions(stateObj);
    return portions && { ...portions, value: this._chosen ?? portions.value };
  }

  /** To call before each drawing: the entity may already have the amount. */
  settle(stateObj: HassEntity | undefined): void {
    if (Number(stateObj?.state) === this._chosen) this._chosen = undefined;
  }

  choose(value: number): void {
    const hass = this._host.hass!;
    const { portions } = resolveEntities(hass, this._host._config!);
    if (!portions) return;
    this._chosen = value;
    this._changed();
    const saving = hass.callService(
      computeDomain(portions),
      "set_value",
      { value },
      { entity_id: portions },
    );
    this._saving = saving;
    saving.then(
      // The entity decides in the end, even if it took another value.
      () => window.setTimeout(() => this._forget(saving), SETTLE_TIME),
      () => this._forget(saving),
    );
  }

  step({ value, min, max, step }: Portions, direction: 1 | -1): void {
    fireEvent(this._host, "haptic", "light");
    this.choose(Math.min(max, Math.max(min, value + direction * step)));
  }

  feed(result: ActionResult | null): void {
    const hass = this._host.hass!;
    const { feed } = resolveEntities(hass, this._host._config!);
    if (!feed || !result || result.busy) return;
    const { domain, service } = feedAction(feed);
    fireEvent(this._host, "haptic", "light");
    // The button gives the chosen amount, so it has to be saved first.
    result.run(
      this._saving.then(() =>
        hass.callService(domain, service, {}, { entity_id: feed }),
      ),
    );
  }

  /** Back to the entity's amount, unless a newer one is being saved. */
  private _forget(saving: Promise<unknown>): void {
    if (this._saving !== saving) return;
    this._chosen = undefined;
    this._saving = Promise.resolve();
    this._changed();
  }
}
