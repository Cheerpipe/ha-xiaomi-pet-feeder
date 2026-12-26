/**
 * The editor as data: the form's schema, and how the card's options become
 * the form's values and back. The form has fields the card doesn't:
 *
 * - `source`: whether the card has a device or a set of entities.
 * - `displayed_elements`: the `show_*` options as one list, as badges do.
 * - `entity` and `icon_entity`: the feeder's main entity and the one of its
 *   icon, the context that the native selectors need.
 */
import {
  mdiFormSelect,
  mdiGestureTap,
  mdiPalette,
  mdiShape,
  mdiTextShort,
} from "@mdi/js";
import {
  DIAL_VALUES,
  DOMAIN,
  elementsOf,
  isShown,
  layoutOf,
  LAYOUTS,
  PORTION_CONTROLS,
  portionsControlOf,
  shownByDefault,
  type Element,
  type FeederCardConfig,
  type FeederEntities,
  type Role,
} from "./config";
import {
  entityIds,
  feederOf,
  findFeeder,
  mainEntity,
  resolveEntities,
} from "./entities";
import {
  action,
  appearanceField,
  commonLabel,
  nativeImage,
  NUMERIC_DOMAINS,
  sourceField,
  withoutEmpty,
  type Source,
} from "./editor-shared";
import type { FormSchema } from "./ha/form";
import type { HomeAssistant } from "./ha/types";
import { layoutImage } from "./layout-images";
import { localize, type TranslationKey } from "./localize/localize";

export interface FormData extends FeederCardConfig {
  source: Source;
  displayed_elements: Element[];
  entity?: string;
  icon_entity?: string;
}

export const sourceOf = (config: FeederCardConfig): Source =>
  !config.device && config.entities ? "entities" : "device";

const displayedElements = (config: FeederCardConfig): Element[] =>
  elementsOf(layoutOf(config)).filter((element) => isShown(config, element));

export const toForm = (
  hass: HomeAssistant,
  config: FeederCardConfig,
): FormData => {
  const entities = resolveEntities(hass, config);
  const entity = mainEntity(entities);
  return {
    ...config,
    source: sourceOf(config),
    layout: layoutOf(config),
    appearance: config.appearance ?? "card",
    dial_value: config.dial_value ?? "goal",
    portions_control: portionsControlOf(config),
    displayed_elements: displayedElements(config),
    ...(entity ? { entity, icon_entity: entities.bowl ?? entity } : {}),
  };
};

/** Moves the card between its device and its entities, keeping the feeder. */
const changeSource = (
  hass: HomeAssistant,
  config: FeederCardConfig,
  source: Source,
): FeederCardConfig => {
  const { device, entities, goal_entity, ...rest } = config;
  if (source === "entities") {
    return {
      ...rest,
      entities: resolveEntities(hass, { ...rest, device, goal_entity }),
    };
  }
  const feeder =
    entityIds(entities ?? {})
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
  "layout",
  "device",
  "entities",
  "goal_entity",
  "name",
  "icon",
  "color",
  "appearance",
];

const orderFields = (config: FeederCardConfig): FeederCardConfig => ({
  ...(Object.fromEntries(
    FIELD_ORDER.flatMap((key) => (key in config ? [[key, config[key]]] : [])),
  ) as FeederCardConfig),
  ...config,
});

/**
 * The options after an edit. Only what the user changed is written, and
 * defaults are left out, so the YAML stays as short as if written by hand.
 */
export const fromForm = (
  hass: HomeAssistant,
  previous: FeederCardConfig,
  form: FormData,
): FeederCardConfig => {
  const { source, displayed_elements, ...edited } = form;
  delete edited.entity;
  delete edited.icon_entity;
  let config = withoutEmpty(edited) as FeederCardConfig;
  if (config.entities) {
    config.entities = withoutEmpty<FeederEntities>(config.entities);
  }
  if (source !== sourceOf(previous)) {
    config = changeSource(hass, config, source);
  }

  const layout = layoutOf(config);
  const before = displayedElements(previous);
  if (layout === layoutOf(previous)) {
    for (const element of elementsOf(layout)) {
      const shown = displayed_elements.includes(element);
      if (shown === before.includes(element)) continue;
      if (shown === shownByDefault(layout, element)) {
        delete config[`show_${element}`];
      } else {
        config[`show_${element}`] = shown;
      }
    }
  }

  // The form always has these; keep them only if they are a choice.
  if (form.portions_control === portionsControlOf(previous)) {
    config.portions_control = previous.portions_control;
  } else if (
    form.portions_control ===
    portionsControlOf({ ...config, portions_control: undefined })
  ) {
    delete config.portions_control;
  }
  if (config.appearance === "card") delete config.appearance;
  if (config.dial_value === "goal") delete config.dial_value;
  if (layout === "tile" && !previous.layout) delete config.layout;
  return orderFields(withoutEmpty(config));
};

// ---------------------------------------------------------- Schema

const ENTITY_SELECTORS: [Role | "problems", object][] = [
  ["status", { filter: { domain: ["sensor", "binary_sensor"] } }],
  ["bowl", { filter: { domain: NUMERIC_DOMAINS } }],
  ["eaten", { filter: { domain: NUMERIC_DOMAINS } }],
  ["goal", { filter: { domain: NUMERIC_DOMAINS } }],
  ["progress", { filter: { domain: NUMERIC_DOMAINS } }],
  [
    "next",
    {
      filter: [
        { domain: "calendar" },
        { domain: "sensor", device_class: "timestamp" },
      ],
    },
  ],
  ["log", { filter: { domain: "sensor" } }],
  ["plan", { filter: { domain: "sensor" } }],
  ["portions", { filter: { domain: ["number", "input_number"] } }],
  [
    "feed",
    { filter: { domain: ["button", "input_button", "script", "scene"] } },
  ],
  ["problems", { multiple: true, filter: { domain: "binary_sensor" } }],
];

const CONTROL_IMAGES = {
  buttons: "feature_style_buttons",
  select: "feature_style_segments",
  slider: "feature_style_slider",
};

export const formSchema = (
  hass: HomeAssistant,
  config: FeederCardConfig,
): FormSchema[] => {
  const text = (key: string) => localize(hass, key as TranslationKey);
  const layout = layoutOf(config);
  const iconActions = ["tile", "overview", "day"].includes(layout);
  const usesGoal =
    isShown(config, "goal") ||
    (layout === "dial" && config.dial_value !== "progress");
  const controls: FormSchema[] = [
    ...(isShown(config, "portions")
      ? [
          {
            name: "portions_control",
            required: true,
            selector: {
              select: {
                mode: "box",
                options: PORTION_CONTROLS.map((value) => ({
                  value,
                  label: text(`editor.portions_control.${value}`),
                  image: nativeImage(CONTROL_IMAGES[value]),
                })),
              },
            },
          },
        ]
      : []),
    ...(isShown(config, "feed")
      ? [{ name: "action_name", selector: { text: {} } }]
      : []),
  ];

  return [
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
      name: "layout",
      required: true,
      selector: {
        select: {
          mode: "box",
          box_max_columns: 2,
          options: LAYOUTS.map((value) => ({
            value,
            label: text(`editor.layout.${value}`),
            image: layoutImage(value),
          })),
        },
      },
    },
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
              options: elementsOf(layout).map((value) => ({
                value,
                label: text(`editor.element.${value}`),
              })),
            },
          },
        },
        ...(layout === "dial"
          ? [
              {
                name: "dial_value",
                required: true,
                selector: {
                  button_toggle: {
                    options: DIAL_VALUES.map((value) => ({
                      value,
                      label: text(`editor.dial_value.${value}`),
                    })),
                  },
                },
              },
            ]
          : []),
        ...(usesGoal && sourceOf(config) === "device"
          ? [
              {
                name: "goal_entity",
                selector: { entity: { filter: { domain: NUMERIC_DOMAINS } } },
              },
            ]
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
            ...(isShown(config, "icon")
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
    ...(controls.length
      ? [
          {
            name: "controls",
            type: "expandable" as const,
            flatten: true,
            iconPath: mdiFormSelect,
            schema: controls,
          },
        ]
      : []),
    {
      name: "interactions",
      type: "expandable",
      flatten: true,
      iconPath: mdiGestureTap,
      schema: [
        action("tap_action", "more-info"),
        ...(iconActions
          ? [
              { name: "", type: "divider" as const },
              action("icon_tap_action", "more-info"),
            ]
          : []),
        {
          name: "",
          type: "optional_actions",
          flatten: true,
          schema: [
            action("hold_action", "none"),
            ...(iconActions ? [action("icon_hold_action", "none")] : []),
            action("double_tap_action", "none"),
            ...(iconActions ? [action("icon_double_tap_action", "none")] : []),
          ],
        },
      ],
    },
  ];
};

const isEntityField = (path: string[] | undefined) =>
  path?.includes("entities") ?? false;

export const fieldLabel = (
  hass: HomeAssistant,
  name: string,
  path?: string[],
): string => {
  if (!name) return "";
  if (isEntityField(path)) {
    return localize(hass, `editor.entities.${name}` as TranslationKey);
  }
  return commonLabel(hass, name);
};

const ENTITY_HELPERS = new Set(["goal", "next", "log", "plan", "problems"]);

export const fieldHelper = (
  hass: HomeAssistant,
  name: string,
  path?: string[],
): string | undefined =>
  isEntityField(path) && ENTITY_HELPERS.has(name)
    ? localize(hass, `editor.entities.${name}_helper` as TranslationKey)
    : name === "goal_entity"
      ? localize(hass, "editor.goal_entity_helper")
      : undefined;
