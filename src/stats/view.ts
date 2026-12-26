/** What a drawing of the statistics card is made from, and its texts. */
import type { Feeder } from "../feeder";
import type { HassEntity, HomeAssistant } from "../ha/types";
import { localize, type TranslationKey } from "../localize/localize";
import type { StatsCardConfig, StatsEntities } from "./config";
import type { Day } from "./days";

/**
 * What fits in the card: `narrow` has no room for a word in each option of the
 * days, and `tiny`, half a section on a phone, neither for the days' names.
 */
export type Width = "tiny" | "narrow" | "wide";

export interface StatsView {
  /** The card, for the events that Home Assistant listens to. */
  host: HTMLElement;
  hass: HomeAssistant;
  config: StatsCardConfig;
  feeder: Feeder;
  entities: StatsEntities;
  /** Oldest first and up to today. */
  days: Day[];
  /** Whether the days without a value may still come. */
  loading: boolean;
  selected: Day;
  select: (date: string) => void;
  setDays: (days: number) => void;
  width: Width;
}

export const statText = (
  { hass }: Pick<StatsView, "hass">,
  key: TranslationKey,
  values?: Record<string, string | number>,
): string => localize(hass, key, values);

/** Any number of the card, with the precision and the unit of its sensor. */
export const amountParts = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  value: number,
): { value: string; unit: string } => {
  const parts = hass.formatEntityStateToParts(stateObj, String(value));
  const join = (type: string) =>
    parts
      .filter((part) => part.type === type)
      .map((part) => part.value)
      .join("");
  return { value: join("value"), unit: join("unit") };
};

export const amountText = (
  hass: HomeAssistant,
  stateObj: HassEntity,
  value: number,
): string => hass.formatEntityState(stateObj, String(value));

const capitalize = (text: string, language: string): string =>
  text.charAt(0).toLocaleUpperCase(language) + text.slice(1);

/** "Today", "Yesterday" and, in the languages with a word for it, the next. */
export const relativeDay = (
  { locale: { language } }: HomeAssistant,
  ago: number,
): string | undefined => {
  if (ago > 2) return undefined;
  const text = new Intl.RelativeTimeFormat(language, {
    numeric: "auto",
  }).format(-ago, "day");
  return /\p{N}/u.test(text) ? undefined : capitalize(text, language);
};

/** A date of the feeder's calendar, which has no time zone. */
export const formatDate = (
  { locale: { language } }: HomeAssistant,
  date: string,
  options: Intl.DateTimeFormatOptions,
): string =>
  capitalize(
    new Intl.DateTimeFormat(language, { ...options, timeZone: "UTC" }).format(
      new Date(`${date}T00:00:00Z`),
    ),
    language,
  );

export const longDay = (hass: HomeAssistant, { ago, date }: Day): string =>
  relativeDay(hass, ago) ??
  formatDate(hass, date, { weekday: "long", day: "numeric", month: "long" });

/** The day and what was eaten, for screen readers and tooltips. */
export const describeDay = ({ hass, feeder }: StatsView, day: Day): string => {
  const name = day.ago
    ? longDay(hass, day)
    : localize(hass, "stats.so_far", { day: longDay(hass, day) });
  const amount =
    day.value === undefined
      ? localize(hass, "stats.no_data")
      : amountText(hass, feeder.main, day.value);
  return `${name}: ${amount}`;
};
