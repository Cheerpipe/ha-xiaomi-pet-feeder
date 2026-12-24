/**
 * What a drawing of the card is made from. The card reads it once, and every
 * layout and piece is a function of it.
 *
 * They are functions and not elements of their own so that everything stays
 * in the card's shadow root, where the rules of UIX reach it.
 */
import { isShown, type Element, type FeederCardConfig } from "./config";
import type { Hours } from "./consumption";
import type { Dispenser } from "./dispenser";
import type { Feeder, Portions } from "./feeder";
import { showMoreInfo } from "./ha/actions";
import type { HomeAssistant } from "./ha/types";
import { localize, type TranslationKey } from "./localize/localize";

export interface View {
  /** The card, for the events that Home Assistant listens to. */
  host: HTMLElement;
  hass: HomeAssistant;
  config: FeederCardConfig;
  feeder: Feeder;
  /** With the amount just chosen; undefined if they are hidden. */
  portions?: Portions;
  dispenser: Dispenser;
  hours?: Hours;
  /** Whether the rows of a sections view decide the height. */
  fixedHeight: boolean;
  /** What the card needs for its content, in pixels. */
  naturalHeight: number;
  /** Whether there is height to spare, as in a popup on a phone. */
  tall: boolean;
}

export const shows = ({ config }: View, element: Element): boolean =>
  isShown(config, element);

export const text = (
  { hass }: View,
  key: TranslationKey,
  values?: Record<string, string | number>,
): string => localize(hass, key, values);

export const moreInfo =
  ({ host }: View, entityId: string) =>
  (ev: Event): void => {
    ev.stopPropagation();
    showMoreInfo(host, entityId);
  };
