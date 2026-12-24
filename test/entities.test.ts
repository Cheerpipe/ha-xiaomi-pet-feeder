import { describe, expect, it } from "vitest";
import {
  deviceEntities,
  feederOf,
  findFeeder,
  mainEntity,
  resolveEntities,
} from "../src/entities";
import { DEVICE, FEEDER_ENTITIES, makeHass } from "./hass";

describe("entities", () => {
  it("finds a feeder's entities whatever their IDs are", () => {
    expect(deviceEntities(makeHass(), DEVICE)).toEqual(FEEDER_ENTITIES);
  });

  it("ignores other integrations' entities in the same device", () => {
    const hass = makeHass();
    hass.entities["sensor.other"] = {
      entity_id: "sensor.other",
      device_id: DEVICE,
      platform: "xiaomi_home",
      translation_key: "status",
    };
    expect(deviceEntities(hass, DEVICE).status).toBe("sensor.gato_estado");
  });

  it("uses the device or the entities of the config", () => {
    const type = "custom:xiaomi-pet-feeder-card";
    const entities = { eaten: "sensor.any" };
    expect(resolveEntities(makeHass(), { type, entities })).toBe(entities);
    expect(resolveEntities(makeHass(), { type })).toEqual({});
    expect(
      resolveEntities(makeHass(), { type, device: DEVICE, entities }).eaten,
    ).toBe("sensor.gato_comido");
  });

  it("recognizes the feeder of an entity", () => {
    const hass = makeHass();
    expect(findFeeder(hass)).toBe(DEVICE);
    expect(feederOf(hass, "sensor.gato_comido")).toBe(DEVICE);
    expect(feederOf(hass, "sun.sun")).toBeUndefined();
    expect(findFeeder({ entities: {}, devices: {} })).toBeUndefined();
  });

  it("has a main entity even without a status", () => {
    expect(mainEntity({ status: "sensor.a", bowl: "sensor.b" })).toBe(
      "sensor.a",
    );
    expect(mainEntity({ portions: "number.a" })).toBe("number.a");
    expect(mainEntity({})).toBeUndefined();
  });
});
