/**
 * The editor of the statistics card as data: the form's schema, and how the
 * options become the form's values and back. See `../editor-form.ts`.
 */
import { mdiGestureTap, mdiPalette, mdiShape, mdiTextShort } from "@mdi/js";
import { DOMAIN } from "../config";
import {
  action,
  appearanceField,
  commonLabel,
  NUMERIC_DOMAINS,
  sourceField,
  withoutEmpty,
  type Source,
} from "../editor-shared";
import { feederOf, findFeeder } from "../entities";
import type { FormSchema } from "../ha/form";
import type { HomeAssistant } from "../ha/types";
import { localize, type TranslationKey } from "../localize/localize";
import {
  dayOptions,
  daysOf,
  DEFAULT_DAYS,
  isShownByDefault,
  MAX_DAYS,
  MIN_DAYS,
  showsStat,
  STATS_ELEMENTS,
  statsEntities,
  statsEntityIds,
  statsMain,
  type StatsCardConfig,
  type StatsElement,
  type StatsRole,
} from "./config";

export interface StatsFormData extends Omit<StatsCardConfig, "days"> {
  type: string;
  source: Source;
  /** The native toggle works with texts, and the slider with numbers. */
  days: string | number;
  /** Whether the days can be changed in the card. */
  days_control: boolean;
  displayed_elements: StatsElement[];
  /** The context that the native selectors need. */
  entity?: string;
  icon_entity?: string;
}

const sourceOf = (config: StatsCardConfig): Source =>
  !config.device && config.entities ? "entities" : "device";

/** The choice of days is a field of its own, next to the days. */
const LISTED_ELEMENTS = STATS_ELEMENTS.filter(
  (element) => element !== "days_control",
);

const displayedElements = (config: StatsCardConfig): StatsElement[] =>
  LISTED_ELEMENTS.filter((element) => showsStat(config, element));

export const statsToForm = (
  hass: HomeAssistant,
  config: StatsCardConfig,
): StatsFormData => {
  const entities = statsEntities(hass, config);
  const entity = statsMain(entities);
  const days = daysOf(config);
  const choice = showsStat(config, "days_control");
  return {
    ...config,
    source: sourceOf(config),
    days: choice ? String(days) : days,
    days_control: choice,
    appearance: config.appearance ?? "card",
    displayed_elements: displayedElements(config),
    ...(entity ? { entity, icon_entity: entities.bowl ?? entity } : {}),
  };
};

/** Moves the card between its device and its entities, keeping the feeder. */
const changeSource = (
  hass: HomeAssistant,
  config: StatsCardConfig,
  source: Source,
): StatsCardConfig => {
  const { device, entities, goal_entity, ...rest } = config;
  if (source === "entities") {
    return {
      ...rest,
      entities: statsEntities(hass, { ...rest, device, goal_entity }),
    };
  }
  const feeder =
    statsEntityIds(entities ?? {})
      .map((entityId) => feederOf(hass, entityId))
      .find(Boolean) ?? findFeeder(hass);
  if (!feeder) return rest;
  const goal = entities?.goal;
  return {
    ...rest,
    device: feeder,
    ...(goal && !feederOf(hass, goal) ? { goal_entity: goal } : {}),
  };
};

const FIELD_ORDER: readonly string[] = [
  "type",
  "device",
  "entities",
  "goal_entity",
  "days",
  "name",
  "icon",
  "color",
  "appearance",
];

const orderFields = (config: StatsCardConfig): StatsCardConfig => ({
  ...(Object.fromEntries(
    FIELD_ORDER.flatMap((key) => (key in config ? [[key, config[key]]] : [])),
  ) as StatsCardConfig),
  ...config,
});

/** Only what the user changed is written, and defaults are left out. */
export const statsFromForm = (
  hass: HomeAssistant,
  previous: StatsCardConfig,
  form: StatsFormData,
): StatsCardConfig => {
  const { source, displayed_elements, days, days_control, ...edited } = form;
  delete edited.entity;
  delete edited.icon_entity;
  let config = withoutEmpty(edited) as StatsCardConfig;
  if (config.entities) config.entities = withoutEmpty(config.entities);
  if (source !== sourceOf(previous)) {
    config = changeSource(hass, config, source);
  }

  const chosen = Number(days) || DEFAULT_DAYS;
  if (chosen === daysOf(previous)) {
    if (previous.days !== undefined) config.days = previous.days;
  } else if (chosen !== DEFAULT_DAYS) {
    config.days = chosen;
  }

  for (const element of STATS_ELEMENTS) {
    const shown =
      element === "days_control"
        ? days_control
        : displayed_elements.includes(element);
    if (shown === showsStat(previous, element)) continue;
    if (shown === isShownByDefault(element)) delete config[`show_${element}`];
    else config[`show_${element}`] = shown;
  }
  if (config.appearance === "card") delete config.appearance;
  return orderFields(config);
};

const numeric = { filter: { domain: NUMERIC_DOMAINS } };

const ENTITY_SELECTORS: [StatsRole | "problems", object][] = [
  ["eaten", numeric],
  ["goal", numeric],
  ["status", { filter: { domain: ["sensor", "binary_sensor"] } }],
  ["bowl", numeric],
  ["log", { filter: { domain: "sensor" } }],
  [
    "next",
    {
      filter: [
        { domain: "calendar" },
        { domain: "sensor", device_class: "timestamp" },
      ],
    },
  ],
  ["dispensed", numeric],
  ["desiccant", { filter: { domain: "sensor" } }],
  ["problems", { multiple: true, filter: { domain: "binary_sensor" } }],
];

/** The elements that the other card has too share its texts. */
const elementLabel = (hass: HomeAssistant, element: StatsElement): string =>
  localize(hass, `editor.element.${element}` as TranslationKey);

export const statsSchema = (
  hass: HomeAssistant,
  config: StatsCardConfig,
): FormSchema[] => [
  sourceField(hass),
  sourceOf(config) === "device"
    ? {
        name: "device",
        selector: { device: { filter: { integration: DOMAIN } } },
      }
    : {
        name: "entities",
        type: "expandable",
        expanded: true,
        iconPath: mdiShape,
        schema: ENTITY_SELECTORS.map(([name, entity]) => ({
          name,
          selector: { entity },
        })),
      },
  {
    name: "days",
    required: true,
    // Fixed days can be any; the others are the ones of the card's control.
    selector: showsStat(config, "days_control")
      ? {
          button_toggle: {
            options: dayOptions(config).map((days) => ({
              value: String(days),
              label: localize(hass, "stats.days", { days }),
            })),
          },
        }
      : { number: { min: MIN_DAYS, max: MAX_DAYS, step: 1, mode: "slider" } },
  },
  { name: "days_control", selector: { boolean: {} } },
  {
    name: "content",
    type: "expandable",
    flatten: true,
    iconPath: mdiTextShort,
    schema: [
      {
        name: "name",
        selector: { entity_name: { default_name: { type: "device" } } },
        context: { entity: "entity" },
      },
      {
        name: "displayed_elements",
        selector: {
          select: {
            mode: "list",
            multiple: true,
            options: LISTED_ELEMENTS.map((value) => ({
              value,
              label: elementLabel(hass, value),
            })),
          },
        },
      },
      ...(showsStat(config, "goal") && sourceOf(config) === "device"
        ? [{ name: "goal_entity", selector: { entity: numeric } }]
        : []),
    ],
  },
  {
    name: "style",
    type: "expandable",
    flatten: true,
    iconPath: mdiPalette,
    schema: [
      {
        name: "",
        type: "grid",
        schema: [
          ...(showsStat(config, "icon")
            ? [
                {
                  name: "icon",
                  selector: { icon: {} },
                  context: { icon_entity: "icon_entity" },
                },
              ]
            : []),
          {
            name: "color",
            selector: { ui_color: { default_color: "primary" } },
          },
        ],
      },
      appearanceField(hass),
    ],
  },
  {
    name: "interactions",
    type: "expandable",
    flatten: true,
    iconPath: mdiGestureTap,
    schema: [
      action("tap_action", "more-info"),
      {
        name: "",
        type: "optional_actions",
        flatten: true,
        schema: [
          action("hold_action", "none"),
          action("double_tap_action", "none"),
        ],
      },
    ],
  },
];

const isEntityField = (path: string[] | undefined) =>
  path?.includes("entities") ?? false;

export const statsFieldLabel = (
  hass: HomeAssistant,
  name: string,
  path?: string[],
): string => {
  if (!name) return "";
  return isEntityField(path)
    ? localize(hass, `editor.entities.${name}` as TranslationKey)
    : commonLabel(hass, name);
};

const HELPERS: Record<string, TranslationKey> = {
  "entities.eaten": "editor.entities.eaten_helper",
  "entities.goal": "editor.entities.goal_helper",
  "entities.log": "editor.entities.log_stats_helper",
  "entities.next": "editor.entities.next_helper",
  "entities.problems": "editor.entities.problems_helper",
  goal_entity: "editor.goal_entity_helper",
  days_control: "editor.days_control_helper",
};

export const statsFieldHelper = (
  hass: HomeAssistant,
  name: string,
  path?: string[],
): string | undefined => {
  const key = HELPERS[isEntityField(path) ? `entities.${name}` : name];
  return key && localize(hass, key);
};
