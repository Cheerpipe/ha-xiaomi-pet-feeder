/** The options of the statistics card and their defaults. */
import { APPEARANCES, type Appearance, type FeederEntities } from "../config";
import {
  entityIds,
  findEntities,
  INTEGRATION_ENTITIES,
  type Registries,
} from "../entities";
import type { ActionConfig, EntityName, LovelaceCardConfig } from "../ha/types";

export const STATS_CARD_TYPE = "xiaomi-pet-feeder-stats-card";
export const STATS_EDITOR_TYPE = `${STATS_CARD_TYPE}-editor`;

/** What an entity is for in the card. */
export const STATS_ROLES = [
  "eaten",
  "goal",
  "status",
  "bowl",
  "log",
  "next",
  "dispensed",
  "desiccant",
] as const;
export type StatsRole = (typeof STATS_ROLES)[number];

export type StatsEntities = Pick<FeederEntities, "problems"> &
  Partial<Record<StatsRole, string>>;

export const STATS_ELEMENTS = [
  "icon",
  "name",
  "state",
  "total",
  "days_control",
  "chart",
  "goal",
  "average",
  "highest",
  "lowest",
  "bowl",
  "last_meal",
  "next",
  "dispensed",
  "desiccant",
] as const;
export type StatsElement = (typeof STATS_ELEMENTS)[number];

const HIDDEN_BY_DEFAULT: readonly StatsElement[] = [
  "next",
  "dispensed",
  "desiccant",
];

/** The periods to choose from. */
export const DAY_OPTIONS = [3, 7, 14, 30];
export const DEFAULT_DAYS = 7;
export const MIN_DAYS = 2;
/** The days that the integration gives. */
export const MAX_DAYS = 30;

export interface StatsCardConfig
  extends LovelaceCardConfig, Partial<Record<`show_${StatsElement}`, boolean>> {
  /** A feeder of the integration: the card finds its entities. */
  device?: string;
  /** Or the entities one by one, from any integration. */
  entities?: StatsEntities;
  /** With a device: a goal other than the food scheduled for today. */
  goal_entity?: string;
  days?: number;
  name?: EntityName;
  icon?: string;
  color?: string;
  appearance?: Appearance;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

export const isShownByDefault = (element: StatsElement): boolean =>
  !HIDDEN_BY_DEFAULT.includes(element);

export const showsStat = (
  config: StatsCardConfig,
  element: StatsElement,
): boolean => config[`show_${element}`] ?? isShownByDefault(element);

export const daysOf = (config: StatsCardConfig): number =>
  config.days ?? DEFAULT_DAYS;

/** The periods of the control; it always has the one of the options. */
export const dayOptions = (config: StatsCardConfig): number[] =>
  [...new Set([...DAY_OPTIONS, daysOf(config)])].sort((a, b) => a - b);

const { eaten, goal, status, bowl, log, next } = INTEGRATION_ENTITIES;

export const statsEntities = (
  hass: Registries,
  config: StatsCardConfig,
): StatsEntities => {
  if (!config.device) return config.entities ?? {};
  const entities: StatsEntities = findEntities(hass, config.device, {
    eaten,
    goal,
    status,
    bowl,
    log,
    next,
    dispensed: "sensor.dispensed_today",
    desiccant: "sensor.desiccant",
  });
  if (config.goal_entity) entities.goal = config.goal_entity;
  return entities;
};

/** All the entities, to know when the card has to draw again. */
export const statsEntityIds = (entities: StatsEntities): string[] => [
  ...STATS_ROLES.flatMap((role) => entities[role] ?? []),
  ...(entities.problems ?? []),
];

/** The entity that stands for the card: name, more-info and actions. */
export const statsMain = (entities: StatsEntities): string | undefined =>
  entities.eaten ?? entityIds(entities)[0] ?? statsEntityIds(entities)[0];

/** Throws, as Home Assistant expects, for options the card can't draw. */
export const assertStatsConfig = (config: StatsCardConfig): void => {
  const { days, appearance, device, entities } = config;
  if (
    days !== undefined &&
    !(Number.isInteger(days) && days >= MIN_DAYS && days <= MAX_DAYS)
  ) {
    throw new Error(`"days" must be a number from ${MIN_DAYS} to ${MAX_DAYS}`);
  }
  if (appearance !== undefined && !APPEARANCES.includes(appearance)) {
    throw new Error(`"appearance" must be one of: ${APPEARANCES.join(", ")}`);
  }
  if (device !== undefined && typeof device !== "string") {
    throw new Error('"device" must be the ID of a device');
  }
  if (
    entities !== undefined &&
    (typeof entities !== "object" ||
      entities === null ||
      Array.isArray(entities))
  ) {
    throw new Error(
      `"entities" must have one entity for each of: ${STATS_ROLES.join(", ")}`,
    );
  }
  if (entities?.problems !== undefined && !Array.isArray(entities.problems)) {
    throw new Error('"entities.problems" must be a list of binary sensors');
  }
};
