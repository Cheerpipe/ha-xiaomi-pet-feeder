import "./card";
import "./editor";
import { CARD_TYPE, LAYOUTS } from "./config";
import { feederOf } from "./entities";
import { localize } from "./localize/localize";
import "./stats/card";
import { STATS_CARD_TYPE } from "./stats/config";
import "./stats/editor";

const type = CARD_TYPE;

window.customCards = window.customCards ?? [];
if (!window.customCards.some((card) => card.type === type)) {
  window.customCards.push({
    type,
    // Read when shown: at load time the user's language isn't known yet.
    get name() {
      return localize(undefined, "card.name");
    },
    get description() {
      return localize(undefined, "card.description");
    },
    preview: true,
    documentationURL:
      "https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/blob/main/docs/card.md",
    // Offered when an entity of a feeder is added to a dashboard.
    getEntitySuggestion: (hass, entityId) => {
      const device = feederOf(hass, entityId);
      if (!device) return null;
      return LAYOUTS.map((layout) => ({
        label: localize(hass, `editor.layout.${layout}`),
        config: { type: `custom:${type}`, layout, device },
      }));
    },
  });
}

if (!window.customCards.some((card) => card.type === STATS_CARD_TYPE)) {
  window.customCards.push({
    type: STATS_CARD_TYPE,
    get name() {
      return localize(undefined, "stats.card_name");
    },
    get description() {
      return localize(undefined, "stats.card_description");
    },
    preview: true,
    documentationURL:
      "https://github.com/Cheerpipe/ha-xiaomi-pet-feeder/blob/main/docs/stats-card.md",
    getEntitySuggestion: (hass, entityId) => {
      const device = feederOf(hass, entityId);
      return device
        ? {
            label: localize(hass, "stats.card_name"),
            config: { type: `custom:${STATS_CARD_TYPE}`, device },
          }
        : null;
    },
  });
}

// The cards are made of Home Assistant's own elements, which the dashboard
// loads with its first cards. Asking for them covers dashboards without any.
void window.loadCardHelpers?.();

console.info(
  `%c ${type} %c ${__VERSION__} `,
  "color: white; background: #03a9f4; font-weight: 700;",
  "color: #03a9f4; background: white; font-weight: 700;",
);
