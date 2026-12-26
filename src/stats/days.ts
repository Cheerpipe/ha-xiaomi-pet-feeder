/**
 * The food eaten each day. It comes from Xiaomi's cloud, in the `days` of the
 * integration's sensor: it is what the app shows, and it has the meals of the
 * hours in which Home Assistant was off. Home Assistant's own statistics fill
 * the days it doesn't have, and are the source for any other sensor.
 */
import { isUsable } from "../entities";
import { startOfDay, wallClock } from "../ha/format";
import type { HassEntity, HomeAssistant } from "../ha/types";
import { MAX_DAYS } from "./config";

export interface Day {
  /** `2026-12-26` */
  date: string;
  /** How many days ago. */
  ago: number;
  /** In the unit of the sensor; undefined if it isn't known. */
  value?: number;
}

type Totals = Map<string, number>;

export const addDays = (date: string, days: number): string => {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days))
    .toISOString()
    .slice(0, 10);
};

const dateIn = (time: Date, timeZone: string): string => {
  const { year, month, day } = wallClock(time, timeZone);
  return new Date(Date.UTC(year, month - 1, day)).toISOString().slice(0, 10);
};

/** Grams in the units that Home Assistant lets choose for a weight. */
const GRAMS: Record<string, number> = {
  mg: 0.001,
  g: 1,
  kg: 1000,
  oz: 28.349523125,
  lb: 453.59237,
};

const unitOf = (stateObj: HassEntity): string | undefined =>
  stateObj.attributes.unit_of_measurement;

interface DayRecord {
  date?: string;
  grams?: number | null;
}

/** From the `days` of the integration's sensor; undefined if it has none. */
export const totalsFromCloud = (
  stateObj: HassEntity,
): { totals: Totals; today?: string } | undefined => {
  const records = stateObj.attributes.days as DayRecord[] | undefined;
  if (!Array.isArray(records)) return undefined;
  const grams = GRAMS[unitOf(stateObj) ?? "g"] ?? 1;
  const totals: Totals = new Map();
  for (const record of records) {
    if (record.date && typeof record.grams === "number") {
      totals.set(record.date, Number((record.grams / grams).toFixed(3)));
    }
  }
  return { totals, today: records.at(-1)?.date };
};

interface StatisticValue {
  start: number;
  change?: number | null;
  max?: number | null;
}

/** From the long-term statistics, which are kept forever. */
export const fetchTotals = async (
  hass: HomeAssistant,
  stateObj: HassEntity,
  now = new Date(),
): Promise<Totals> => {
  const timeZone = hass.config.time_zone;
  const { entity_id } = stateObj;
  const unit = unitOf(stateObj);
  const start = new Date(now.getTime() - (MAX_DAYS - 1) * 86_400_000);
  const result = await hass.callWS<Record<string, StatisticValue[]>>({
    type: "recorder/statistics_during_period",
    start_time: startOfDay(start, timeZone).toISOString(),
    statistic_ids: [entity_id],
    period: "day",
    // A sensor that isn't a total has no change, but it does have a maximum.
    types: ["change", "max"],
    ...(unit && unit in GRAMS ? { units: { mass: unit } } : {}),
  });
  const totals: Totals = new Map();
  for (const { start, change, max } of result[entity_id] ?? []) {
    const value = change ?? max;
    if (typeof value === "number") {
      totals.set(dateIn(new Date(start), timeZone), value);
    }
  }
  return totals;
};

/** Statistics are read again after this time if a day is still missing. */
const STALE = 10 * 60_000;

/** Keeps the days, and reads the statistics only when they are needed. */
export class DaysReader {
  /** Whether the days that are missing may still come. */
  loading = false;

  private _cloud: Totals = new Map();

  private _statistics: Totals = new Map();

  private _today = "";

  private _source?: HassEntity;

  private _key?: string;

  private _readAt = 0;

  private readonly _changed: () => void;

  constructor(changed: () => void) {
    this._changed = changed;
  }

  update(hass: HomeAssistant, stateObj: HassEntity | undefined): void {
    this._source = stateObj;
    const now = new Date();
    this._today = dateIn(now, hass.config.time_zone);
    if (!stateObj) return;
    const cloud = totalsFromCloud(stateObj);
    this._cloud = cloud?.totals ?? new Map();
    // The feeder's own day, so that today's value is never yesterday's.
    this._today = cloud?.today ?? this._today;

    const key = [stateObj.entity_id, unitOf(stateObj), this._today].join();
    const other = !this._key?.startsWith(`${stateObj.entity_id},`);
    if (other) this._statistics = new Map();
    const complete = this.last(MAX_DAYS).every(
      ({ ago, value }) => !ago || value !== undefined,
    );
    if (complete) return;
    if (key === this._key && now.getTime() - this._readAt < STALE) return;
    this._key = key;
    this._readAt = now.getTime();
    this.loading = this._statistics.size === 0;
    fetchTotals(hass, stateObj, now).then(
      (totals) => this._settle(key, totals),
      // Without the recorder there is only what the sensor has.
      () => this._settle(key, this._statistics),
    );
  }

  /** The last days, oldest first and up to today. */
  last(count: number): Day[] {
    return Array.from({ length: count }, (_, index) => {
      const ago = count - 1 - index;
      const date = addDays(this._today, -ago);
      if (!ago && isUsable(this._source)) {
        const value = Number(this._source.state);
        return { date, ago, value: isNaN(value) ? undefined : value };
      }
      return {
        date,
        ago,
        value: this._cloud.get(date) ?? this._statistics.get(date),
      };
    });
  }

  private _settle(key: string, totals: Totals): void {
    if (this._key !== key) return;
    this._statistics = totals;
    this.loading = false;
    this._changed();
  }
}

type KnownDay = Day & { value: number };

export interface Summary {
  average?: number;
  /** How many finished days are in the average. */
  days: number;
  highest?: KnownDay;
  lowest?: KnownDay;
}

/** Decimals only say something in small amounts, like the ones in kg. */
const round = (value: number): number =>
  Number(value.toFixed(value < 10 ? 2 : 0));

/** Today isn't over: it can only be the day with the most food. */
export const summarize = (days: Day[]): Summary => {
  const known = days.filter((day): day is KnownDay => day.value !== undefined);
  const finished = known.filter(({ ago }) => ago);
  const most = (list: KnownDay[], sign: 1 | -1) =>
    list.reduce<KnownDay | undefined>(
      (best, day) =>
        !best || (day.value - best.value) * sign >= 0 ? day : best,
      undefined,
    );
  return {
    average: finished.length
      ? round(
          finished.reduce((sum, { value }) => sum + value, 0) / finished.length,
        )
      : undefined,
    days: finished.length,
    highest: most(known, 1),
    lowest: most(finished, -1),
  };
};
