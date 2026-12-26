import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import "../src/xiaomi-pet-feeder-card";
import type { FormSchema } from "../src/ha/form";
import type { HomeAssistant } from "../src/ha/types";
import { en } from "../src/localize/en";
import type { XiaomiPetFeederStatsCard } from "../src/stats/card";
import {
  assertStatsConfig,
  dayOptions,
  STATS_ELEMENTS,
  type StatsCardConfig,
} from "../src/stats/config";
import {
  addDays,
  DaysReader,
  fetchTotals,
  summarize,
  totalsFromCloud,
  type Day,
} from "../src/stats/days";
import {
  statsFieldHelper,
  statsFieldLabel,
  statsFromForm,
  statsSchema,
  statsToForm,
  type StatsFormData,
} from "../src/stats/editor-form";
import { isTallStats, statsGridOptions } from "../src/stats/size";
import { rowsHeight } from "../src/rows";
import { DEVICE, makeHass } from "./hass";

const type = "custom:xiaomi-pet-feeder-stats-card";
const EATEN = "sensor.gato_comido";
const TODAY = "2026-12-26";

/** The integration's sensor, with 40 g plus the days ago of each day. */
const withDays = (
  changes: Record<number, number | null> = {},
  attributes: Record<string, unknown> = {},
) =>
  makeHass({
    [EATEN]: [
      "31",
      {
        ...attributes,
        days: Array.from({ length: 30 }, (_, index) => {
          const ago = 29 - index;
          return {
            date: addDays(TODAY, -ago),
            grams: ago in changes ? changes[ago] : 40 + ago,
          };
        }),
      },
    ],
  });

const at = (date: string, time = "12:00:00-03:00") =>
  new Date(`${date}T${time}`);

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(at(TODAY));
  document.body.replaceChildren();
});
afterEach(() => vi.useRealTimers());

describe("days", () => {
  it("goes through months, years and leap days", () => {
    expect(addDays("2027-01-01", -1)).toBe("2026-12-31");
    expect(addDays("2028-03-01", -1)).toBe("2028-02-29");
  });

  it("reads Xiaomi's days in the unit of the sensor", () => {
    const hass = withDays({ 1: 500, 2: null }, { unit_of_measurement: "kg" });
    const { totals, today } = totalsFromCloud(hass.states[EATEN]!)!;
    expect(today).toBe(TODAY);
    expect(totals.get("2026-12-25")).toBe(0.5);
    expect(totals.has("2026-12-24")).toBe(false);
  });

  it("does not ask for statistics when no day is missing", () => {
    const hass = withDays();
    const reader = new DaysReader(() => {});
    reader.update(hass, hass.states[EATEN]);
    expect(hass.callWS).not.toHaveBeenCalled();
    expect(reader.last(3).map(({ value }) => value)).toEqual([42, 41, 31]);
  });

  it("fills only the missing days with the statistics", async () => {
    const hass = withDays({ 2: null, 3: 0 });
    const start = (date: string) => at(date, "00:00:00-03:00").getTime();
    vi.mocked(hass.callWS).mockResolvedValue({
      [EATEN]: [
        { start: start("2026-12-23"), change: 99 },
        { start: start("2026-12-24"), change: 77 },
      ],
    });
    const changed = vi.fn();
    const reader = new DaysReader(changed);
    reader.update(hass, hass.states[EATEN]);
    expect(reader.loading).toBe(true);
    await vi.waitFor(() => expect(changed).toHaveBeenCalled());
    // A day with 0 g is known: the cat didn't eat.
    expect(reader.last(4).map(({ value }) => value)).toEqual([0, 77, 41, 31]);
    reader.update(hass, hass.states[EATEN]);
    expect(hass.callWS).toHaveBeenCalledTimes(1);
  });

  it("leaves a day unknown when there are no statistics", async () => {
    const hass = withDays({ 1: null });
    vi.mocked(hass.callWS).mockRejectedValue(new Error("no recorder"));
    const changed = vi.fn();
    const reader = new DaysReader(changed);
    reader.update(hass, hass.states[EATEN]);
    await vi.waitFor(() => expect(changed).toHaveBeenCalled());
    expect(reader.last(2)[0].value).toBeUndefined();
    expect(reader.loading).toBe(false);
  });

  it("gives the days of the statistics their date where DST changes", async () => {
    // Chile goes from -04:00 to -03:00 on September 6, 2026 at midnight.
    const hass = makeHass();
    vi.mocked(hass.callWS).mockResolvedValue({
      [EATEN]: [
        { start: Date.parse("2026-09-05T00:00:00-04:00"), change: 10 },
        { start: Date.parse("2026-09-06T01:00:00-03:00"), change: 20 },
        { start: Date.parse("2026-09-07T00:00:00-03:00"), max: 30 },
      ],
    });
    const totals = await fetchTotals(
      hass,
      hass.states[EATEN]!,
      at("2026-09-08"),
    );
    expect([...totals]).toEqual([
      ["2026-09-05", 10],
      ["2026-09-06", 20],
      ["2026-09-07", 30],
    ]);
  });

  it("follows a sensor without days past midnight", () => {
    const hass = makeHass();
    vi.mocked(hass.callWS).mockResolvedValue({});
    const reader = new DaysReader(() => {});
    reader.update(hass, hass.states[EATEN]);
    expect(reader.last(1)[0].date).toBe(TODAY);
    vi.setSystemTime(at("2026-12-27", "00:01:00-03:00"));
    reader.update(hass, hass.states[EATEN]);
    expect(reader.last(1)[0].date).toBe("2026-12-27");
    expect(hass.callWS).toHaveBeenCalledTimes(2);
  });
});

describe("summary", () => {
  const list = (...values: (number | undefined)[]): Day[] =>
    values.map((value, index) => ({
      date: addDays(TODAY, index + 1 - values.length),
      ago: values.length - 1 - index,
      value,
    }));

  it("leaves today and the unknown days out of the average", () => {
    const summary = summarize(list(40, undefined, 50, 5));
    expect(summary).toMatchObject({ average: 45, days: 2 });
    expect(summary.lowest?.value).toBe(40);
    expect(summary.highest?.value).toBe(50);
  });

  it("can have its highest day today, but not the lowest", () => {
    const summary = summarize(list(40, 0, 60));
    expect(summary.highest?.ago).toBe(0);
    expect(summary.lowest).toMatchObject({ ago: 1, value: 0 });
  });

  it("says nothing without finished days", () => {
    expect(summarize(list(undefined, 5)).average).toBeUndefined();
  });
});

const mount = async (
  config: Partial<StatsCardConfig> = {},
  hass: HomeAssistant = withDays(),
) => {
  const card = document.createElement(
    "xiaomi-pet-feeder-stats-card",
  ) as XiaomiPetFeederStatsCard;
  card.setConfig({ type, device: DEVICE, ...config });
  card.hass = hass;
  document.body.append(card);
  await card.updateComplete;
  return card;
};
const findAll = (card: XiaomiPetFeederStatsCard, selector: string) => [
  ...card.shadowRoot!.querySelectorAll<HTMLElement>(selector),
];
const text = (card: XiaomiPetFeederStatsCard, selector = "ha-card") =>
  findAll(card, selector)[0]?.textContent?.replace(/\s+/g, " ").trim();
const choose = async (card: XiaomiPetFeederStatsCard, days: number) => {
  findAll(card, ".days-control")[0].dispatchEvent(
    new CustomEvent("value-changed", { detail: { value: String(days) } }),
  );
  await card.updateComplete;
};

describe("statistics card", () => {
  it("shows a week, today and the summary", async () => {
    const card = await mount();
    expect(findAll(card, ".days-columns .day")).toHaveLength(7);
    expect(text(card, ".reading")).toBe("31 g · Today, so far");
    expect(text(card, ".metric.average")).toContain("44 g");
    expect(text(card, ".goal-key")).toBe("Today's goal: 40 g");
  });

  it("shows a row for each of up to three days", async () => {
    const card = await mount({ days: 3 });
    const labels = findAll(card, ".days-rows .label").map((label) =>
      label.textContent!.replace(/\s+/g, " ").trim(),
    );
    expect(labels[0]).toBe("Today so far");
    expect(labels[1]).toMatch(/^Yesterday/);
  });

  it("changes the days and chooses one in the card", async () => {
    const card = await mount();
    await choose(card, 14);
    expect(findAll(card, ".day")).toHaveLength(14);
    findAll(card, '[data-date="2026-12-25"]')[0].click();
    await card.updateComplete;
    expect(text(card, ".reading")).toBe("41 g · Yesterday");
  });

  it("keeps the days of the options without the control", async () => {
    const card = await mount({ days: 5, show_days_control: false });
    expect(findAll(card, ".days-control")).toHaveLength(0);
    expect(findAll(card, ".day")).toHaveLength(5);
  });

  it("goes back to the days of the options when the control is hidden", async () => {
    const card = await mount();
    await choose(card, 30);
    card.setConfig({ type, device: DEVICE, show_days_control: false });
    await card.updateComplete;
    expect(findAll(card, ".day")).toHaveLength(7);
  });

  it("tells an unknown day from one without food", async () => {
    const hass = withDays({ 1: null, 2: 0 });
    vi.mocked(hass.callWS).mockRejectedValue(new Error("no recorder"));
    const card = await mount({}, hass);
    await vi.waitFor(() => expect(findAll(card, ".no-data")).toHaveLength(1));
    expect(findAll(card, ".no-data")[0].getAttribute("aria-label")).toBe(
      "Yesterday: No data",
    );
    expect(text(card, '[data-date="2026-12-24"] .amount')).toBe("0");
  });

  it("goes through the days with the arrows", async () => {
    const card = await mount();
    findAll(card, ".chart")[0].dispatchEvent(
      new KeyboardEvent("keydown", { key: "ArrowLeft" }),
    );
    await card.updateComplete;
    expect(text(card, ".reading")).toBe("41 g · Yesterday");
    expect(findAll(card, '.day[tabindex="0"]')).toHaveLength(1);
  });

  it("hides each element", async () => {
    const hidden = Object.fromEntries(
      STATS_ELEMENTS.map((element) => [`show_${element}`, false]),
    );
    const card = await mount(hidden);
    expect(text(card)).toBe("");
  });

  it("works with a sensor of any integration", async () => {
    const hass = makeHass({ "sensor.other": ["12"] });
    vi.mocked(hass.callWS).mockResolvedValue({});
    const card = await mount(
      { device: undefined, entities: { eaten: "sensor.other" } },
      hass,
    );
    expect(text(card, ".reading")).toContain("12");
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({ statistic_ids: ["sensor.other"] }),
    );
  });

  it.each([1, 31, 2.5, "7"])("rejects %s days", (days) => {
    expect(() => assertStatsConfig({ type, days: days as number })).toThrow(
      '"days"',
    );
  });

  it("is in the card picker", () => {
    const card = window.customCards!.find(
      (card) => card.type === "xiaomi-pet-feeder-stats-card",
    );
    expect(card?.name).toBe(en["stats.card_name"]);
  });
});

describe("size of the statistics card", () => {
  it("takes fewer rows with less in it", () => {
    const rows = (config: Partial<StatsCardConfig>) =>
      statsGridOptions({ type, ...config }).rows as number;
    expect(rows({ show_days_control: false })).toBeLessThan(rows({}));
    expect(rows({ show_next: true, show_dispensed: true })).toBeGreaterThan(
      rows({}),
    );
    const { rows: natural, min_rows } = statsGridOptions({ type });
    expect(min_rows).toBeLessThan(natural as number);
    expect(isTallStats({ type }, rowsHeight(natural as number))).toBe(false);
    expect(isTallStats({ type }, rowsHeight((natural as number) + 1))).toBe(
      true,
    );
  });
});

describe("statistics editor", () => {
  const hass = makeHass();
  const edit = (
    config: StatsCardConfig,
    changes: Partial<StatsFormData> = {},
  ) =>
    statsFromForm(hass, config, { ...statsToForm(hass, config), ...changes });
  const walk = (
    schema: readonly FormSchema[],
    path: string[] = [],
  ): [FormSchema, string[]][] =>
    schema.flatMap((item) => [
      [item, path] as [FormSchema, string[]],
      ...walk(item.schema ?? [], [...path, item.name]),
    ]);
  const base: StatsCardConfig = { type, device: DEVICE };

  it("leaves a config alone when nothing changes", () => {
    const configs: StatsCardConfig[] = [
      base,
      { ...base, days: 7, show_next: true, uix: { style: "a" } },
      { ...base, days: 5, show_days_control: false },
      {
        type,
        entities: { eaten: "sensor.a", problems: ["binary_sensor.a"] },
        grid_options: { columns: 6 },
      },
    ];
    for (const config of configs) expect(edit(config)).toEqual(config);
  });

  it("writes the days as a number, and leaves out the default", () => {
    expect(edit(base, { days: "14" })).toEqual({ ...base, days: 14 });
    expect(edit({ ...base, days: 14 }, { days: "7" })).toEqual(base);
  });

  it("fixes any number of days", () => {
    const fixed = edit(base, { days_control: false });
    expect(fixed).toEqual({ ...base, show_days_control: false });
    const selector = (config: StatsCardConfig) =>
      statsSchema(hass, config).find(({ name }) => name === "days")!.selector;
    expect(selector(base)).toHaveProperty("button_toggle");
    expect(selector(fixed)).toHaveProperty("number");
    const five = edit(fixed, { days: 5 });
    expect(five).toEqual({ ...fixed, days: 5 });
    // And the control has them among its options when it comes back.
    expect(edit(five, { days_control: true })).toEqual({ ...base, days: 5 });
    expect(dayOptions(five)).toEqual([3, 5, 7, 14, 30]);
  });

  it("goes from a device to its entities and back", () => {
    const entities = edit(base, { source: "entities" });
    expect(entities.device).toBeUndefined();
    expect(entities.entities).toMatchObject({ eaten: EATEN });
    expect(edit(entities, { source: "device" })).toEqual(base);
  });

  it("has a text for every field and option", () => {
    const texts = new Set<string>(Object.values(en));
    for (const config of [base, { type, entities: {} }]) {
      for (const [{ name }, path] of walk(statsSchema(hass, config))) {
        if (name) expect(statsFieldLabel(hass, name, path), name).toBeTruthy();
        const helper = statsFieldHelper(hass, name, path);
        if (helper) expect(texts).toContain(helper);
      }
    }
    for (const element of STATS_ELEMENTS) {
      if (element === "days_control") continue;
      expect(en).toHaveProperty([`editor.element.${element}`]);
    }
  });
});
