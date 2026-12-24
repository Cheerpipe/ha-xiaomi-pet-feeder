/** The feeder's day, as the list in the home screen of Xiaomi's app. */
import {
  mdiAlertCircle,
  mdiCheckCircle,
  mdiClockOutline,
  mdiMinusCircleOutline,
  mdiPaw,
  mdiTrayArrowDown,
} from "@mdi/js";
import type { FeederEntities } from "./config";
import { stateOf } from "./feeder";
import type { HassEntity, HomeAssistant } from "./ha/types";
import type { TranslationKey } from "./localize/localize";

export type DayKind =
  "pending" | "dispensed" | "manual" | "failed" | "skipped" | "meal";

export interface DayEntry {
  kind: DayKind;
  time: Date;
  label: TranslationKey;
  portions?: number;
  grams?: number;
  stateObj: HassEntity;
}

export const DAY_ICONS: Record<DayKind, string> = {
  pending: mdiClockOutline,
  dispensed: mdiCheckCircle,
  manual: mdiTrayArrowDown,
  failed: mdiAlertCircle,
  skipped: mdiMinusCircleOutline,
  meal: mdiPaw,
};

/** `feedings` of the integration's scheduled feedings. */
interface Feeding {
  time?: string;
  portions?: number;
  state?: string;
  result?: string;
}

/** `records` of the integration's feeding log. */
interface LogRecord {
  time?: string;
  type?: string;
  grams?: number | null;
  portions?: number | null;
  source?: string;
  result?: string;
}

const FAILURES = [
  "food_stuck",
  "out_of_food",
  "bowl_full",
  "interrupted_by_update",
] as const;

const failure = (result: string | undefined): TranslationKey => {
  const known = FAILURES.find((reason) => reason === result);
  return known ? `day.${known}` : "day.failed";
};

const SOURCES: Record<string, TranslationKey> = {
  app: "day.app",
  button: "day.button",
};

/** The integration matches a feeding and its record within this time. */
const SAME_FEEDING = 120_000;

const list = <T>(value: unknown): T[] => (Array.isArray(value) ? value : []);

const fromPlan = (stateObj: HassEntity | undefined): DayEntry[] =>
  list<Feeding>(stateObj?.attributes.feedings).map(
    ({ time, portions, state, result }) => {
      const kind = (["pending", "dispensed", "skipped"] as const).find(
        (known) => known === state,
      );
      return {
        kind: kind ?? "failed",
        time: new Date(time ?? NaN),
        label: kind ? `day.${kind}` : failure(result),
        portions,
        stateObj: stateObj!,
      };
    },
  );

const fromLog = (stateObj: HassEntity | undefined): DayEntry[] =>
  list<LogRecord>(stateObj?.attributes.records).map(
    ({ time, type, grams, portions, source, result }) => {
      const entry = { time: new Date(time ?? NaN), stateObj: stateObj! };
      if (type === "meal") {
        return { ...entry, kind: "meal", label: "day.meal", grams: grams ?? 0 };
      }
      const amount = { portions: portions ?? undefined };
      if (result && result !== "ok") {
        return { ...entry, ...amount, kind: "failed", label: failure(result) };
      }
      const manual = SOURCES[source ?? ""];
      return {
        ...entry,
        ...amount,
        kind: manual ? "manual" : "dispensed",
        label: manual ?? "day.dispensed",
      };
    },
  );

/** Newest first, so what comes next is at the top. */
export const dayEntries = (
  hass: HomeAssistant,
  entities: FeederEntities,
  shows: { plan: boolean; meals: boolean },
): DayEntry[] => {
  const plan = shows.plan ? fromPlan(stateOf(hass, entities.plan)) : [];
  const log = fromLog(stateOf(hass, entities.log)).filter((entry) =>
    entry.kind === "meal"
      ? shows.meals
      : shows.plan &&
        // A scheduled one that is already in the plan.
        (entry.kind === "manual" ||
          !plan.some(
            ({ time }) =>
              Math.abs(time.getTime() - entry.time.getTime()) <= SAME_FEEDING,
          )),
  );
  return [...plan, ...log]
    .filter(({ time }) => !isNaN(time.getTime()))
    .sort((a, b) => b.time.getTime() - a.time.getTime());
};
