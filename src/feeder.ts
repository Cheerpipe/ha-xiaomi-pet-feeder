/** What the feeder is doing, read from its entities. */
import type { FeederEntities, SourceConfig } from "./config";
import { isUsable, mainEntity, resolveEntities } from "./entities";
import { formatTime, fromWallClock } from "./ha/format";
import type { EntityName, HassEntity, HomeAssistant } from "./ha/types";

export const GRAMS_PER_PORTION = 10;

export type Severity = "warning" | "error";

/** States of the integration's status sensor that need attention. */
const ALERTS: Record<string, Severity> = {
  food_stuck: "error",
  bowl_error: "error",
  food_low: "warning",
  low_intake: "warning",
  refill_due: "warning",
};

const DISPENSING = "dispensing";

export interface Alert {
  severity: Severity;
  stateObj: HassEntity;
  text: string;
}

export const stateOf = (
  hass: HomeAssistant,
  entityId: string | undefined,
): HassEntity | undefined => (entityId ? hass.states[entityId] : undefined);

export const isDispensing = (
  hass: HomeAssistant,
  entities: FeederEntities,
): boolean => stateOf(hass, entities.status)?.state === DISPENSING;

/** The most important thing wrong with the feeder. */
export const findAlert = (
  hass: HomeAssistant,
  entities: FeederEntities,
): Alert | undefined => {
  const status = stateOf(hass, entities.status);
  if (status && ALERTS[status.state]) {
    return {
      severity: ALERTS[status.state],
      stateObj: status,
      text: hass.formatEntityState(status),
    };
  }
  for (const entityId of entities.problems ?? []) {
    const stateObj = stateOf(hass, entityId);
    if (stateObj?.state === "on") {
      return {
        severity: "warning",
        stateObj,
        text:
          hass.formatEntityName(stateObj, { type: "entity" }) ||
          hass.formatEntityName(stateObj),
      };
    }
  }
  return undefined;
};

const NAIVE_TIME = /^(\d+)-(\d+)-(\d+)[ T](\d+):(\d+)/;

/**
 * When the next feeding is: the start of a calendar's next event (written in
 * the server's time) or the state of a timestamp sensor.
 */
export const nextFeeding = (
  hass: HomeAssistant,
  stateObj: HassEntity | undefined,
): Date | undefined => {
  if (!stateObj || stateObj.state === "unavailable") return undefined;
  if (!stateObj.entity_id.startsWith("calendar.")) {
    const time = new Date(stateObj.state);
    return isNaN(time.getTime()) ? undefined : time;
  }
  const match = NAIVE_TIME.exec(String(stateObj.attributes.start_time ?? ""));
  if (!match) return undefined;
  const [year, month, day, hour, minute] = match.slice(1).map(Number);
  return fromWallClock(
    { year, month, day, hour, minute, second: 0 },
    hass.config.time_zone,
  );
};

export const formatNextFeeding = (
  hass: HomeAssistant,
  stateObj: HassEntity | undefined,
): string | undefined => {
  const time = nextFeeding(hass, stateObj);
  return time && formatTime(hass, time);
};

export interface Portions {
  stateObj: HassEntity;
  value: number;
  min: number;
  max: number;
  step: number;
}

export const readPortions = (
  stateObj: HassEntity | undefined,
): Portions | undefined => {
  if (!stateObj) return undefined;
  const { min, max, step } = stateObj.attributes;
  const value = Number(stateObj.state);
  return {
    stateObj,
    value: isUsable(stateObj) && !isNaN(value) ? value : (min ?? 1),
    min: min ?? 1,
    max: max ?? 15,
    step: step || 1,
  };
};

/** The grams a pet is expected to eat today; undefined without a goal. */
export const readGoal = (
  stateObj: HassEntity | undefined,
): number | undefined => {
  const goal = isUsable(stateObj) ? Number(stateObj.state) : NaN;
  return goal > 0 ? goal : undefined;
};

/** Food eaten, as a percentage of the goal. It can go over 100. */
export const goalPercent = (
  eaten: HassEntity | undefined,
  goal: HassEntity | undefined,
): number | undefined => {
  const grams = readGoal(goal);
  const value = isUsable(eaten) ? Number(eaten.state) : NaN;
  return grams && !isNaN(value) ? (value / grams) * 100 : undefined;
};

const SELECT_SIZE = 5;

/** The amounts of the segmented control; it always has the current one. */
export const portionOptions = ({ value, min, max, step }: Portions) => {
  const options: number[] = [];
  for (let n = min; n <= max && options.length < SELECT_SIZE; n += step) {
    options.push(n);
  }
  if (!options.includes(value)) options[options.length - 1] = value;
  return options;
};

/** How to press the entity of the feed button. */
export const feedAction = (
  entityId: string,
): { domain: string; service: string } => {
  const domain = entityId.split(".")[0];
  return {
    domain,
    service: ["button", "input_button"].includes(domain) ? "press" : "turn_on",
  };
};

/** The feeder at a given moment. */
export interface Feeder {
  entities: FeederEntities;
  main: HassEntity;
  name: string;
  alert?: Alert;
  dispensing: boolean;
  unavailable: boolean;
  /** Alert, dispensing or unavailable: shown before anything else. */
  notice?: string;
  next?: string;
}

/** Undefined if there is no entity to read. */
export const readFeeder = (
  hass: HomeAssistant,
  config: SourceConfig & { name?: EntityName },
  entities: FeederEntities = resolveEntities(hass, config),
  mainId = mainEntity(entities),
): Feeder | undefined => {
  const main = stateOf(hass, mainId);
  if (!main) return undefined;
  const alert = findAlert(hass, entities);
  const dispensing = !alert && isDispensing(hass, entities);
  const unavailable = main.state === "unavailable";
  return {
    entities,
    main,
    name:
      hass.formatEntityName(main, config.name ?? { type: "device" }) ||
      hass.formatEntityName(main),
    alert,
    dispensing,
    unavailable,
    notice:
      alert?.text ??
      (dispensing || unavailable ? hass.formatEntityState(main) : undefined),
    next: formatNextFeeding(hass, stateOf(hass, entities.next)),
  };
};
