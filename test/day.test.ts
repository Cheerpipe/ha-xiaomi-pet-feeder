import { describe, expect, it } from "vitest";
import { dayEntries } from "../src/day";
import { FEEDER_ENTITIES, makeHass } from "./hass";

const at = (time: string) => `2026-12-24T${time}:00+00:00`;

const hass = makeHass({
  "sensor.gato_restantes": [
    "1",
    {
      feedings: [
        { time: at("08:00"), portions: 1, state: "dispensed" },
        {
          time: at("10:00"),
          portions: 2,
          state: "failed",
          result: "food_stuck",
        },
        { time: at("12:00"), portions: 1, state: "skipped" },
        { time: at("20:00"), portions: 1, state: "pending" },
      ],
    },
  ],
  "sensor.gato_registro": [
    "4",
    {
      records: [
        // The one of 8:00, already in the plan.
        { time: at("08:01"), type: "dispense", portions: 1, source: "plan" },
        { time: at("08:01"), type: "dispense", portions: 3, source: "app" },
        { time: at("09:00"), type: "meal", grams: 4 },
        { time: "never", type: "meal", grams: 9 },
      ],
    },
  ],
});

const labels = (plan: boolean, meals: boolean, entities = FEEDER_ENTITIES) =>
  dayEntries(hass, entities, { plan, meals }).map(({ label }) => label);

describe("daily plan", () => {
  it("merges the feedings and the log, newest first", () => {
    expect(labels(true, true)).toEqual([
      "day.pending",
      "day.skipped",
      "day.food_stuck",
      "day.meal",
      "day.app",
      "day.dispensed",
    ]);
  });

  it("shows only the feedings or only the meals", () => {
    expect(labels(false, true)).toEqual(["day.meal"]);
    expect(labels(true, false)).not.toContain("day.meal");
  });

  it("uses the log for the feedings when there is no plan", () => {
    expect(labels(true, true, { ...FEEDER_ENTITIES, plan: "" })).toEqual([
      "day.meal",
      "day.dispensed",
      "day.app",
    ]);
  });
});
