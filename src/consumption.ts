/**
 * Grams eaten in each hour of today: from the integration's feeding log, or
 * for any other sensor from the increases in its history.
 */
import { startOfDay, wallClock } from "./ha/format";
import type { HassEntity, HomeAssistant } from "./ha/types";

export type Hours = number[];

const noHours = (): Hours => new Array<number>(24).fill(0);

interface FeedingRecord {
  time?: string;
  type?: string;
  grams?: number | null;
}

/** From the `records` of the feeding log; undefined if it has none. */
export const hoursFromLog = (
  stateObj: HassEntity | undefined,
  timeZone: string,
): Hours | undefined => {
  const records = stateObj?.attributes.records as FeedingRecord[] | undefined;
  if (!Array.isArray(records)) return undefined;
  const hours = noHours();
  for (const { time, type, grams } of records) {
    if (type !== "meal" || !time || !grams) continue;
    const date = new Date(time);
    if (!isNaN(date.getTime())) hours[wallClock(date, timeZone).hour] += grams;
  }
  return hours;
};

/** A state in the compressed format of `history/history_during_period`. */
export interface HistoryState {
  s: string;
  lu: number;
}

/** From the history of a sensor that grows during the day and then resets. */
export const hoursFromHistory = (
  history: HistoryState[],
  timeZone: string,
): Hours => {
  const hours = noHours();
  let previous: number | undefined;
  for (const { s, lu } of history) {
    const value = s === "" ? NaN : Number(s);
    if (isNaN(value)) continue;
    if (previous !== undefined) {
      const eaten = value >= previous ? value - previous : value;
      hours[wallClock(new Date(lu * 1000), timeZone).hour] += eaten;
    }
    previous = value;
  }
  return hours;
};

export const fetchHours = async (
  hass: HomeAssistant,
  entityId: string,
  now = new Date(),
): Promise<Hours> => {
  const timeZone = hass.config.time_zone;
  const history = await hass.callWS<Record<string, HistoryState[]>>({
    type: "history/history_during_period",
    start_time: startOfDay(now, timeZone).toISOString(),
    entity_ids: [entityId],
    minimal_response: true,
    no_attributes: true,
    significant_changes_only: false,
  });
  return hoursFromHistory(history[entityId] ?? [], timeZone);
};
