import { describe, expect, it } from "vitest";
import { hoursFromHistory, hoursFromLog } from "../src/consumption";
import {
  feedAction,
  findAlert,
  formatNextFeeding,
  nextFeeding,
  portionOptions,
  readPortions,
} from "../src/feeder";
import { formatHour } from "../src/ha/format";
import { FEEDER_ENTITIES, makeHass } from "./hass";

const TIME_ZONE = "America/Santiago";

describe("alerts", () => {
  it("come from the status, with their severity", () => {
    const alert = (state: string) =>
      findAlert(makeHass({ "sensor.gato_estado": [state] }), FEEDER_ENTITIES);
    expect(alert("schedule_running")).toBeUndefined();
    expect(alert("dispensing")).toBeUndefined();
    expect(alert("food_low")?.severity).toBe("warning");
    expect(alert("food_stuck")?.severity).toBe("error");
  });

  it("come from any binary sensor that is on", () => {
    const hass = makeHass({
      "binary_sensor.a": ["off"],
      "binary_sensor.b": ["on"],
    });
    const problems = ["binary_sensor.a", "binary_sensor.b"];
    expect(findAlert(hass, { problems })?.text).toBe("binary_sensor.b");
  });
});

describe("next feeding", () => {
  it("reads a calendar's time as the server's", () => {
    const hass = makeHass();
    const calendar = hass.states["calendar.gato"];
    expect(nextFeeding(hass, calendar)?.toISOString()).toBe(
      "2026-12-24T13:00:00.000Z",
    );
    expect(formatNextFeeding(hass, calendar)).toBe("10:00");
    hass.locale.time_format = "12";
    expect(formatNextFeeding(hass, calendar)).toMatch(/^10:00\sAM$/);
  });

  it("reads a timestamp sensor", () => {
    const hass = makeHass({ "sensor.next": ["2026-12-24T13:30:00+00:00"] });
    expect(formatNextFeeding(hass, hass.states["sensor.next"])).toBe("10:30");
  });

  it("is empty when there is none", () => {
    const hass = makeHass({
      "sensor.next": ["unknown"],
      "calendar.gato": ["off", { start_time: undefined }],
    });
    expect(nextFeeding(hass, hass.states["sensor.next"])).toBeUndefined();
    expect(nextFeeding(hass, hass.states["calendar.gato"])).toBeUndefined();
  });
});

describe("portions", () => {
  it("offers five amounts, and always the current one", () => {
    const options = (state: string, attributes = {}) => {
      const hass = makeHass({ "number.gato_porciones": [state, attributes] });
      return portionOptions(
        readPortions(hass.states["number.gato_porciones"])!,
      );
    };
    expect(options("2")).toEqual([1, 2, 3, 4, 5]);
    expect(options("9")).toEqual([1, 2, 3, 4, 9]);
    expect(options("2", { max: 3 })).toEqual([1, 2, 3]);
  });

  it("feeds with what each domain has", () => {
    expect(feedAction("button.a")).toEqual({
      domain: "button",
      service: "press",
    });
    expect(feedAction("script.a").service).toBe("turn_on");
  });
});

describe("consumption by hour", () => {
  it("adds up the meals of the log", () => {
    const hass = makeHass({
      "sensor.gato_registro": [
        "3",
        {
          records: [
            { time: "2026-12-24T10:20:00+00:00", type: "meal", grams: 5 },
            { time: "2026-12-24T10:05:00+00:00", type: "meal", grams: 4 },
            {
              time: "2026-12-24T09:00:00+00:00",
              type: "dispense",
              portions: 1,
            },
          ],
        },
      ],
    });
    const hours = hoursFromLog(hass.states["sensor.gato_registro"], TIME_ZONE)!;
    expect(hours[7]).toBe(9);
    expect(hours.reduce((a, b) => a + b)).toBe(9);
    expect(
      hoursFromLog(hass.states["sensor.gato_comido"], TIME_ZONE),
    ).toBeUndefined();
  });

  it("adds up the increases of a sensor that resets", () => {
    const at = (iso: string) => new Date(iso).getTime() / 1000;
    const hours = hoursFromHistory(
      [
        { s: "40", lu: at("2026-12-24T03:00:00Z") },
        { s: "3", lu: at("2026-12-24T03:10:00Z") },
        { s: "unavailable", lu: at("2026-12-24T08:00:00Z") },
        { s: "10", lu: at("2026-12-24T11:00:00Z") },
      ],
      TIME_ZONE,
    );
    expect(hours[0]).toBe(3);
    expect(hours[8]).toBe(7);
  });

  it("labels the hours as the user reads them", () => {
    const hass = makeHass();
    expect(formatHour(hass, 18)).toBe("18:00");
    hass.locale.time_format = "12";
    expect(formatHour(hass, 18)).toMatch(/^6\sPM$/);
  });
});
