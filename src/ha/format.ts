/** Formatting rules of the frontend (`common/datetime`, `common/color`). */
import type { FrontendLocale, HomeAssistant } from "./types";

const THEME_COLORS = new Set(
  (
    "primary accent red pink purple deep-purple indigo blue light-blue cyan " +
    "teal green light-green lime yellow amber orange deep-orange brown " +
    "light-grey grey dark-grey blue-grey black white primary-text " +
    "secondary-text disabled"
  ).split(" "),
);

/** `red` → `var(--red-color)`; any other CSS color is returned as is. */
export const computeCssColor = (color: string): string =>
  THEME_COLORS.has(color) ? `var(--${color}-color)` : color;

/** Whether times are written with AM and PM (`use_am_pm.ts`). */
export const useAmPm = (locale: FrontendLocale): boolean => {
  if (locale.time_format === "language" || locale.time_format === "system") {
    const language =
      locale.time_format === "language" ? locale.language : undefined;
    return new Date(2023, 0, 1, 22).toLocaleString(language).includes("10");
  }
  return locale.time_format === "12";
};

export const resolveTimeZone = (hass: HomeAssistant): string =>
  hass.locale.time_zone === "local"
    ? Intl.DateTimeFormat().resolvedOptions().timeZone || hass.config.time_zone
    : hass.config.time_zone;

export const formatTime = (
  hass: HomeAssistant,
  date: Date,
  timeZone = resolveTimeZone(hass),
): string =>
  new Intl.DateTimeFormat(hass.locale.language, {
    hour: "numeric",
    minute: "2-digit",
    hourCycle: useAmPm(hass.locale) ? "h12" : "h23",
    timeZone,
  }).format(date);

/** An hour of the day for a chart's axis: `18:00`, or `6 PM`. */
export const formatHour = (hass: HomeAssistant, hour: number): string => {
  const date = new Date(Date.UTC(2024, 0, 1, hour));
  return useAmPm(hass.locale)
    ? new Intl.DateTimeFormat(hass.locale.language, {
        hour: "numeric",
        hourCycle: "h12",
        timeZone: "UTC",
      }).format(date)
    : formatTime(hass, date, "UTC");
};

export interface WallClock {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

/** The clock on the wall of a time zone at a moment. */
export const wallClock = (date: Date, timeZone: string): WallClock => {
  const parts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
    timeZone,
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
    second: get("second"),
  };
};

const wallTime = ({ year, month, day, hour, minute, second }: WallClock) =>
  Date.UTC(year, month - 1, day, hour, minute, second);

/** The moment at which a time zone's clock shows this time. */
export const fromWallClock = (clock: WallClock, timeZone: string): Date => {
  const target = wallTime(clock);
  let time = target;
  // The offset at the first guess can differ from the one at the result.
  for (let pass = 0; pass < 2; pass++) {
    time += target - wallTime(wallClock(new Date(time), timeZone));
  }
  return new Date(time);
};

export const startOfDay = (now: Date, timeZone: string): Date =>
  fromWallClock(
    { ...wallClock(now, timeZone), hour: 0, minute: 0, second: 0 },
    timeZone,
  );

const SPACED_PERCENT = ["cs", "de", "fi", "fr", "sk", "sv"];

/** Like the frontend's own percentages, which don't follow `Intl`. */
export const formatPercent = (hass: HomeAssistant, value: number): string =>
  `${Math.round(value)}${
    SPACED_PERCENT.includes(hass.locale.language.split("-")[0]) ? " " : ""
  }%`;
