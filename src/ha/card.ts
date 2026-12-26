/** What any card made for Home Assistant's dashboards needs. */
import { localize } from "../localize/localize";
import type { HomeAssistant } from "./types";

const HASS_KEYS = [
  "entities",
  "devices",
  "locale",
  "localize",
  "formatEntityState",
  "formatEntityStateToParts",
  "formatEntityName",
] as const;

/** Whether something that a card draws has changed. */
export const hassChanged = (
  previous: HomeAssistant,
  hass: HomeAssistant,
  entityIds: string[],
): boolean =>
  HASS_KEYS.some((key) => previous[key] !== hass[key]) ||
  entityIds.some((id) => previous.states[id] !== hass.states[id]);

/** The editor is an `ha-form`, which Home Assistant loads with its editors. */
export const loadForm = async (): Promise<void> => {
  if (customElements.get("ha-form")) return;
  await window.loadCardHelpers?.();
  const tile = customElements.get("hui-tile-card") as
    { getConfigElement?: () => Promise<unknown> } | undefined;
  await tile?.getConfigElement?.();
};

/** Why there is nothing to draw. */
export const missingText = (
  hass: HomeAssistant,
  device: string | undefined,
  entityIds: string[],
): string => {
  if (hass.config.state === "NOT_RUNNING") {
    return hass.localize("ui.panel.lovelace.warning.starting");
  }
  if (entityIds.length) {
    return hass.localize("ui.card.common.entity_not_found");
  }
  return device && !hass.devices[device]
    ? localize(hass, "card.device_not_found")
    : localize(hass, "card.no_feeder");
};
