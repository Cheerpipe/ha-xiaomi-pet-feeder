import { describe, expect, it } from "vitest";
import {
  APPEARANCES,
  ELEMENTS,
  LAYOUTS,
  PORTION_CONTROLS,
  type FeederCardConfig,
} from "../src/config";
import {
  fieldHelper,
  fieldLabel,
  formSchema,
  fromForm,
  toForm,
  type FormData,
} from "../src/editor-form";
import type { FormSchema } from "../src/ha/form";
import { en } from "../src/localize/en";
import { es } from "../src/localize/es";
import { DEVICE, FEEDER_ENTITIES, makeHass } from "./hass";

const type = "custom:xiaomi-pet-feeder-card";
const hass = makeHass();

const edit = (config: FeederCardConfig, changes: Partial<FormData> = {}) =>
  fromForm(hass, config, { ...toForm(hass, config), ...changes });

describe("editor", () => {
  it("leaves a config alone when nothing changes", () => {
    const configs: FeederCardConfig[] = [
      { type, device: DEVICE },
      { type, layout: "tile", device: DEVICE },
      {
        type,
        layout: "overview",
        entities: { eaten: "sensor.a", problems: ["binary_sensor.a"] },
        name: [{ type: "device" }, { type: "text", text: "!" }],
        portions_control: "select",
        show_icon: true,
        show_next: false,
        tap_action: { action: "none" },
      },
    ];
    for (const config of configs) expect(edit(config)).toEqual(config);
  });

  it("keeps the options of UIX and of the dashboard", () => {
    const config: FeederCardConfig = {
      type,
      device: DEVICE,
      uix: { style: "ha-card { color: red; }" },
      grid_options: { columns: 6 },
      visibility: [{ condition: "user", users: ["a"] }],
    };
    expect(edit(config, { color: "teal" })).toEqual({
      ...config,
      color: "teal",
    });
  });

  it("goes from a device to its entities and back", () => {
    const device: FeederCardConfig = { type, device: DEVICE, color: "teal" };
    const entities = edit(device, { source: "entities" });
    expect(entities).toEqual({
      type,
      entities: FEEDER_ENTITIES,
      color: "teal",
    });
    expect(edit(entities, { source: "device" })).toEqual(device);
  });

  it("stays in the entities when all of them are removed", () => {
    const config: FeederCardConfig = { type, entities: { eaten: "sensor.a" } };
    const emptied = edit(config, { entities: { eaten: "" } });
    expect(emptied).toEqual({ type, entities: {} });
    expect(toForm(hass, emptied).source).toBe("entities");
  });

  it("writes only the elements that differ from the layout's", () => {
    const config: FeederCardConfig = { type, device: DEVICE };
    const shown = toForm(hass, config).displayed_elements;
    const hidden = edit(config, {
      displayed_elements: shown.filter((element) => element !== "eaten"),
    });
    expect(hidden).toEqual({ ...config, show_eaten: false });
    expect(edit(hidden, { displayed_elements: shown })).toEqual(config);
    expect(
      edit(config, { displayed_elements: [...shown, "progress"] }),
    ).toEqual({ ...config, show_progress: true });
  });

  it("does not turn a layout's defaults into options", () => {
    expect(edit({ type, device: DEVICE }, { layout: "graph" })).toEqual({
      type,
      layout: "graph",
      device: DEVICE,
    });
  });

  it("writes the portions control only when it is not the layout's", () => {
    const config: FeederCardConfig = {
      type,
      layout: "overview",
      device: DEVICE,
    };
    const slider = edit(config, { portions_control: "slider" });
    expect(slider.portions_control).toBe("slider");
    expect(edit(slider, { portions_control: "select" })).toEqual(config);
  });

  it("sets another goal, and keeps it in the entities", () => {
    const config: FeederCardConfig = { type, device: DEVICE, layout: "dial" };
    const custom = edit(config, { goal_entity: "input_number.goal" });
    expect(custom).toEqual({ ...config, goal_entity: "input_number.goal" });
    expect(edit(custom, { source: "entities" })).toEqual({
      type,
      layout: "dial",
      entities: { ...FEEDER_ENTITIES, goal: "input_number.goal" },
    });
  });

  it("writes what the dial measures only when it is not the goal", () => {
    const config: FeederCardConfig = { type, device: DEVICE, layout: "dial" };
    const schedule = edit(config, { dial_value: "progress" });
    expect(schedule).toEqual({ ...config, dial_value: "progress" });
    expect(edit(schedule, { dial_value: "goal" })).toEqual(config);
  });

  it("removes what is cleared", () => {
    expect(
      edit(
        { type, device: DEVICE, action_name: "Go", icon: "mdi:cat" },
        { action_name: "", icon: undefined },
      ),
    ).toEqual({ type, device: DEVICE });
  });

  it("only asks for the fields a layout uses", () => {
    const names = (config: FeederCardConfig) => {
      const walk = (schema: readonly FormSchema[]): string[] =>
        schema.flatMap((item) => [item.name, ...walk(item.schema ?? [])]);
      return walk(formSchema(hass, config));
    };
    const tile = names({ type, device: DEVICE });
    expect(tile).toContain("device");
    expect(tile).not.toContain("entities");
    expect(tile).toContain("icon_tap_action");
    const dial = names({ type, layout: "dial", entities: {} });
    expect(dial).toContain("entities");
    expect(dial).not.toContain("icon_tap_action");
    expect(dial).not.toContain("icon");
    const bare = names({ type, show_portions: false, show_feed: false });
    expect(bare).not.toContain("controls");
  });

  it("has a text for every field and option", () => {
    const walk = (schema: readonly FormSchema[], path: string[] = []) => {
      for (const item of schema) {
        const label = fieldLabel(hass, item.name, path);
        if (item.name) expect(label, item.name).toBeTruthy();
        fieldHelper(hass, item.name, path);
        walk(item.schema ?? [], [...path, item.name]);
      }
    };
    for (const layout of LAYOUTS) {
      walk(formSchema(hass, { type, layout, device: DEVICE }));
      walk(formSchema(hass, { type, layout, entities: {} }));
    }
    const options = [
      ...LAYOUTS.map((value) => `editor.layout.${value}`),
      ...ELEMENTS.map((value) => `editor.element.${value}`),
      ...PORTION_CONTROLS.map((value) => `editor.portions_control.${value}`),
      ...APPEARANCES.map((value) => `editor.appearance.${value}`),
    ];
    for (const key of options) expect(en).toHaveProperty([key]);
    expect(Object.keys(es)).toEqual(Object.keys(en));
  });
});
