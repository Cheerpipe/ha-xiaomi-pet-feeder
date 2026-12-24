/** Finds the entities that the card shows. */
import {
  DOMAIN,
  ROLES,
  type FeederCardConfig,
  type FeederEntities,
  type Role,
} from "./config";
import type { HassEntity, HomeAssistant } from "./ha/types";

/** The integration's entity for each role, as `domain.translation_key`. */
const INTEGRATION_ENTITIES: Record<Role, string> = {
  status: "sensor.status",
  bowl: "sensor.bowl_food",
  eaten: "sensor.eaten_today",
  goal: "sensor.food_goal",
  progress: "sensor.schedule_progress",
  next: "calendar.feeding",
  log: "sensor.feeding_log",
  plan: "sensor.feedings_left",
  portions: "number.portions",
  feed: "button.dispense",
};

export const computeDomain = (entityId: string): string =>
  entityId.substring(0, entityId.indexOf("."));

type Registries = Pick<HomeAssistant, "entities" | "devices">;

/** The entities of a feeder, whatever they were renamed to. */
export const deviceEntities = (
  hass: Registries,
  deviceId: string,
): FeederEntities => {
  const found = new Map<string, string>();
  for (const entry of Object.values(hass.entities)) {
    if (entry?.device_id === deviceId && entry.platform === DOMAIN) {
      const domain = computeDomain(entry.entity_id);
      found.set(`${domain}.${entry.translation_key}`, entry.entity_id);
    }
  }
  const entities: FeederEntities = {};
  for (const role of ROLES) {
    const entityId = found.get(INTEGRATION_ENTITIES[role]);
    if (entityId) entities[role] = entityId;
  }
  return entities;
};

/** The first feeder of the integration, to start a new card with. */
export const findFeeder = (hass: Registries): string | undefined =>
  Object.values(hass.entities).find(
    (entry) =>
      entry?.platform === DOMAIN &&
      entry.device_id &&
      hass.devices[entry.device_id],
  )?.device_id ?? undefined;

/** The feeder that an entity belongs to. */
export const feederOf = (
  hass: Registries,
  entityId: string | undefined,
): string | undefined => {
  const entry = entityId ? hass.entities[entityId] : undefined;
  return entry?.platform === DOMAIN
    ? (entry.device_id ?? undefined)
    : undefined;
};

export const resolveEntities = (
  hass: Registries,
  config: FeederCardConfig,
): FeederEntities => {
  if (!config.device) return config.entities ?? {};
  const entities = deviceEntities(hass, config.device);
  if (config.goal_entity) entities.goal = config.goal_entity;
  return entities;
};

/** All the entities, to know when the card has to draw again. */
export const entityIds = (entities: FeederEntities): string[] => [
  ...ROLES.flatMap((role) => entities[role] ?? []),
  ...(entities.problems ?? []),
];

/** The entity that stands for the feeder: name, more-info and actions. */
export const mainEntity = (entities: FeederEntities): string | undefined =>
  entities.status ??
  entities.bowl ??
  entities.eaten ??
  entities.feed ??
  entityIds(entities)[0];

export const isUsable = (
  stateObj: HassEntity | undefined,
): stateObj is HassEntity =>
  stateObj !== undefined &&
  stateObj.state !== "unavailable" &&
  stateObj.state !== "unknown";
