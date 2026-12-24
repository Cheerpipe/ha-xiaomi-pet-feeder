import type { HassEntity } from "home-assistant-js-websocket";
import { vi } from "vitest";
import type { HomeAssistant } from "../src/ha/types";

export const DEVICE = "feeder-1";

const stateObj = (
  entity_id: string,
  state: string,
  attributes: Record<string, unknown> = {},
): HassEntity =>
  ({
    entity_id,
    state,
    attributes,
    last_changed: "",
    last_updated: "",
    context: { id: "", user_id: null, parent_id: null },
  }) as HassEntity;

/** Entity IDs are renamed on purpose: only the registry identifies them. */
const FEEDER: [string, string, string, object?][] = [
  ["sensor.gato_estado", "status", "schedule_running"],
  ["sensor.gato_cuenco", "bowl_food", "18", { unit_of_measurement: "g" }],
  ["sensor.gato_comido", "eaten_today", "31", { unit_of_measurement: "g" }],
  ["sensor.gato_meta", "food_goal", "40", { unit_of_measurement: "g" }],
  [
    "sensor.gato_programa",
    "schedule_progress",
    "50",
    { unit_of_measurement: "%" },
  ],
  ["sensor.gato_registro", "feeding_log", "2", { records: [] }],
  ["sensor.gato_restantes", "feedings_left", "2", { feedings: [] }],
  ["calendar.gato", "feeding", "off", { start_time: "2026-12-24 10:00:00" }],
  [
    "number.gato_porciones",
    "portions",
    "2",
    { min: 1, max: 15, step: 1, unit_of_measurement: "portions" },
  ],
  ["button.gato_dispensar", "dispense", "unknown"],
];

export const FEEDER_ENTITIES = {
  status: "sensor.gato_estado",
  bowl: "sensor.gato_cuenco",
  eaten: "sensor.gato_comido",
  goal: "sensor.gato_meta",
  progress: "sensor.gato_programa",
  next: "calendar.gato",
  log: "sensor.gato_registro",
  plan: "sensor.gato_restantes",
  portions: "number.gato_porciones",
  feed: "button.gato_dispensar",
};

export const makeHass = (
  changes: Record<string, [string, Record<string, unknown>?]> = {},
): HomeAssistant => {
  const states: HomeAssistant["states"] = {};
  const entities: HomeAssistant["entities"] = {};
  for (const [id, translation_key, state, attributes] of FEEDER) {
    states[id] = stateObj(id, state, { ...attributes });
    entities[id] = {
      entity_id: id,
      device_id: DEVICE,
      platform: "xiaomi_pet_feeder",
      translation_key,
    };
  }
  for (const [id, [state, attributes]] of Object.entries(changes)) {
    states[id] = stateObj(id, state, {
      ...states[id]?.attributes,
      ...attributes,
    });
  }
  const parts = (obj: HassEntity, state = obj.state) => [
    { type: "value" as const, value: state },
    ...(obj.attributes.unit_of_measurement
      ? [
          { type: "literal" as const, value: " " },
          { type: "unit" as const, value: obj.attributes.unit_of_measurement },
        ]
      : []),
  ];
  return {
    states,
    entities,
    devices: { [DEVICE]: { id: DEVICE, name: "Gato", name_by_user: null } },
    language: "en",
    locale: { language: "en", time_format: "24", time_zone: "server" },
    config: { state: "RUNNING", time_zone: "America/Santiago" },
    themes: {},
    localize: (key) => key,
    callWS: vi.fn(),
    callService: vi.fn().mockResolvedValue(undefined),
    formatEntityState: (obj, state) =>
      parts(obj, state)
        .map(({ value }) => value)
        .join(""),
    formatEntityStateToParts: parts,
    formatEntityName: (obj, name) =>
      typeof name === "string"
        ? name
        : entities[obj.entity_id]
          ? "Gato"
          : obj.entity_id,
  };
};
