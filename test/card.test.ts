import { beforeEach, describe, expect, it, vi } from "vitest";
import "../src/xiaomi-pet-feeder-card";
import type { XiaomiPetFeederCard } from "../src/card";
import { LAYOUTS, type FeederCardConfig } from "../src/config";
import type { HomeAssistant } from "../src/ha/types";
import { DEVICE, FEEDER_ENTITIES, makeHass } from "./hass";

const type = "custom:xiaomi-pet-feeder-card";

/** Stand-ins of the native elements that the card calls. */
class ActionResult extends HTMLElement {
  busy = false;
  result: Promise<unknown> = Promise.resolve();
  run(action: Promise<unknown>) {
    this.result = action.catch((err: unknown) => err);
    return this.result;
  }
}
customElements.define("ha-action-result", ActionResult);

const mount = async (config: Partial<FeederCardConfig>, hass = makeHass()) => {
  const card = document.createElement(
    "xiaomi-pet-feeder-card",
  ) as XiaomiPetFeederCard;
  card.setConfig({ type, ...config });
  card.hass = hass;
  document.body.append(card);
  await card.updateComplete;
  return card;
};

const find = <T extends HTMLElement = HTMLElement>(
  card: XiaomiPetFeederCard,
  selector: string,
) => card.shadowRoot!.querySelector<T>(selector);

const text = (card: XiaomiPetFeederCard, selector = "ha-card") =>
  find(card, selector)?.textContent?.replace(/\s+/g, " ").trim();

const feed = async (card: XiaomiPetFeederCard) => {
  find(card, ".feed")!.click();
  return find<ActionResult>(card, "ha-action-result")!.result;
};

beforeEach(() => document.body.replaceChildren());

describe("card", () => {
  it.each(LAYOUTS)(
    "draws the %s layout from a device or entities",
    async (layout) => {
      for (const source of [
        { device: DEVICE },
        { entities: FEEDER_ENTITIES },
      ]) {
        const card = await mount({ layout, ...source });
        expect(find(card, `ha-card.${layout}`)).toBeTruthy();
        expect(text(card)).toContain("18 g");
        expect(find(card, ".feed")).toBeTruthy();
        expect(find(card, ".portions")).toBeTruthy();
      }
    },
  );

  it.each(LAYOUTS)(
    "can hide every element of the %s layout",
    async (layout) => {
      const card = await mount({
        layout,
        device: DEVICE,
        show_icon: false,
        show_name: false,
        show_state: false,
        show_bowl: false,
        show_eaten: false,
        show_progress: false,
        show_next: false,
        show_graph: false,
        show_goal: false,
        show_plan: false,
        show_meals: false,
        show_portions: false,
        show_feed: false,
      });
      expect(text(card)).toBe("");
    },
  );

  it("shows an alert before the food", async () => {
    const hass = makeHass({ "sensor.gato_estado": ["food_stuck"] });
    const card = await mount({ device: DEVICE }, hass);
    expect(find(card, "ha-card.alert.error")).toBeTruthy();
    expect(find(card, "ha-tile-badge")).toBeTruthy();
    expect(text(card, "[slot=secondary]")).toMatch(/^food_stuck · 18 g/);
  });

  it("measures the food goal in the dial", async () => {
    const arc = (card: XiaomiPetFeederCard) =>
      (find(card, "ha-control-circular-slider") as any).value;
    const config = { device: DEVICE, layout: "dial" } as const;
    const card = await mount(config);
    expect(arc(card)).toBe(77.5);
    expect(text(card, ".primary")).toBe("Eaten of 40 g");
    expect(text(card, ".foot")).toBe("78% of the goal");

    // Over the goal the arc is full, and the text says how much.
    const over = await mount(
      config,
      makeHass({ "sensor.gato_comido": ["50"] }),
    );
    expect(arc(over)).toBe(100);
    expect(text(over, ".foot")).toBe("125% of the goal");

    // The schedule, by choice or because there is no goal.
    expect(arc(await mount({ ...config, dial_value: "progress" }))).toBe(50);
    const none = await mount(config, makeHass({ "sensor.gato_meta": ["0"] }));
    expect(arc(none)).toBe(50);
    expect(text(none, ".primary")).toBe("Eaten today");
  });

  it("spreads the dial over a height with room to spare", async () => {
    const height = vi
      .spyOn(HTMLElement.prototype, "clientHeight", "get")
      .mockReturnValue(736);
    const resized: (() => void)[] = [];
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: () => void) {
          resized.push(callback);
        }
        observe() {}
        disconnect() {}
      },
    );
    const mountIn = async (
      layout: string | undefined,
      config: Partial<FeederCardConfig> = {},
    ) => {
      const card = await mount({ device: DEVICE, layout: "dial", ...config });
      card.layout = layout;
      resized.at(-1)!();
      await card.updateComplete;
      return card;
    };
    try {
      const card = await mountIn("grid");
      expect(find(card, "ha-card.tall")).toBeTruthy();
      expect(text(card, ".current .label")).toBe("Next feeding");
      expect(find(card, ".state-line")).toBeNull();
      expect(find(card, ".stepper")).toBeNull();
      expect(find(card, "ha-control-number-buttons")).toBeTruthy();
      expect(text(card, ".feed small")).toBe("≈ 20 g");

      // A height that follows the content has none to spare.
      for (const other of [
        await mountIn(undefined),
        await mountIn("grid", { grid_options: { rows: "auto" } }),
      ]) {
        expect(find(other, "ha-card.tall")).toBeNull();
        expect(find(other, ".state-line")).toBeTruthy();
        expect(find(other, ".stepper")).toBeTruthy();
      }

      // It goes back when the height does.
      height.mockReturnValue(440);
      resized[0]();
      await card.updateComplete;
      expect(find(card, "ha-card.tall")).toBeNull();
    } finally {
      height.mockRestore();
      vi.unstubAllGlobals();
    }
  });

  it("takes another goal for the feeder", async () => {
    const hass = makeHass({ "input_number.meta": ["62"] });
    const card = await mount(
      { device: DEVICE, layout: "dial", goal_entity: "input_number.meta" },
      hass,
    );
    expect(text(card, ".foot")).toBe("50% of the goal");
  });

  it("shows the goal in the tile only when asked to", async () => {
    const line = async (config: Partial<FeederCardConfig>) =>
      text(await mount({ device: DEVICE, ...config }), "[slot=secondary]");
    expect(await line({})).toBe("18 g in the bowl · 31 g eaten today");
    expect(await line({ show_goal: true })).toContain("31 of 40 g eaten today");
  });

  it("lists the day", async () => {
    const config = { device: DEVICE, layout: "day" } as const;
    const empty = await mount(config);
    expect(text(empty, ".empty")).toBe("No records today");
    expect(find(empty, ".fill")!.style.width).toBe("77.5%");
    const card = await mount(
      config,
      makeHass({
        "sensor.gato_restantes": [
          "1",
          {
            feedings: [
              {
                time: "2026-12-24T20:00:00+00:00",
                portions: 2,
                state: "pending",
              },
            ],
          },
        ],
      }),
    );
    expect(text(card, ".entry.pending .label")).toBe("Scheduled");
    expect(text(card, ".entry.pending .value")).toBe("2 portions");
  });

  it("can add the feedings to the other layouts", async () => {
    const hass = makeHass({
      "sensor.gato_registro": [
        "1",
        {
          records: [
            { time: "2026-12-24T09:00:00+00:00", type: "meal", grams: 4 },
          ],
        },
      ],
    });
    for (const layout of ["overview", "dial", "graph"] as const) {
      const config = { device: DEVICE, layout };
      expect(find(await mount(config, hass), ".entries")).toBeNull();
      const card = await mount({ ...config, show_meals: true }, hass);
      expect(text(card, ".entry.meal .value")).toBe("4 g");
      expect(find(card, "ha-card.has-day")).toBeTruthy();
    }
  });

  it("says once that the feeder is unavailable", async () => {
    const hass = makeHass({
      "sensor.gato_estado": ["unavailable"],
      "sensor.gato_cuenco": ["unavailable"],
    });
    const card = await mount({ device: DEVICE, layout: "overview" }, hass);
    expect(text(card, ".metric.bowl .value")).toBe("—");
    expect(text(card)!.match(/unavailable/g)).toHaveLength(1);
    expect(find(card, "ha-card.unavailable")).toBeTruthy();
  });

  it("can't feed while it dispenses or is unavailable", async () => {
    const disabled = async (hass: HomeAssistant) =>
      (find(await mount({ device: DEVICE }, hass), ".feed") as any).disabled;
    expect(await disabled(makeHass())).toBe(false);
    expect(
      await disabled(makeHass({ "sensor.gato_estado": ["dispensing"] })),
    ).toBe(true);
    expect(
      await disabled(makeHass({ "button.gato_dispensar": ["unavailable"] })),
    ).toBe(true);
  });

  it("saves the portions before it feeds", async () => {
    const hass = makeHass();
    let saved = () => {};
    vi.mocked(hass.callService).mockImplementationOnce(
      () => new Promise<void>((resolve) => (saved = resolve)),
    );
    const card = await mount({ device: DEVICE, layout: "dial" }, hass);
    find(card, "ha-outlined-icon-button:last-child")!.click();
    await card.updateComplete;
    expect(text(card, ".amount")).toBe("3 portions ≈ 30 g");
    const done = feed(card);
    await Promise.resolve();
    expect(hass.callService).toHaveBeenCalledTimes(1);
    expect(hass.callService).toHaveBeenCalledWith(
      "number",
      "set_value",
      { value: 3 },
      { entity_id: "number.gato_porciones" },
    );
    saved();
    await done;
    expect(hass.callService).toHaveBeenLastCalledWith(
      "button",
      "press",
      {},
      { entity_id: "button.gato_dispensar" },
    );
  });

  it("does not feed another amount when saving fails", async () => {
    const hass = makeHass();
    vi.mocked(hass.callService).mockRejectedValueOnce(new Error("offline"));
    const card = await mount({ device: DEVICE, layout: "dial" }, hass);
    find(card, "ha-outlined-icon-button:last-child")!.click();
    expect(await feed(card)).toBeInstanceOf(Error);
    expect(hass.callService).toHaveBeenCalledTimes(1);
    await card.updateComplete;
    expect(text(card, ".amount")).toContain("2 portions");
    // Now the card shows the amount that the feeder has, so it can feed it.
    await feed(card);
    expect(hass.callService).toHaveBeenLastCalledWith(
      "button",
      "press",
      {},
      { entity_id: "button.gato_dispensar" },
    );
  });

  it("keeps the last of several quick taps", async () => {
    const hass = makeHass();
    const card = await mount({ device: DEVICE, layout: "dial" }, hass);
    const plus = find(card, "ha-outlined-icon-button:last-child")!;
    plus.click();
    await card.updateComplete;
    plus.click();
    // The first amount arrives when the second one is already chosen.
    card.hass = makeHass({ "number.gato_porciones": ["3"] });
    await card.updateComplete;
    expect(text(card, ".amount")).toContain("4 portions");
    card.hass = makeHass({ "number.gato_porciones": ["4"] });
    await card.updateComplete;
    card.hass = makeHass({ "number.gato_porciones": ["7"] });
    await card.updateComplete;
    expect(text(card, ".amount")).toContain("7 portions");
  });

  it("opens the more-info of a reading", async () => {
    const card = await mount({ device: DEVICE, layout: "overview" });
    const opened = vi.fn();
    card.addEventListener("hass-more-info", (ev) =>
      opened((ev as CustomEvent).detail),
    );
    find(card, ".metric.eaten")!.click();
    expect(opened).toHaveBeenCalledWith({ entityId: "sensor.gato_comido" });
  });

  it("lets Home Assistant run the tap actions", async () => {
    const tap_action = { action: "navigate", navigation_path: "#feeder" };
    const card = await mount({ device: DEVICE, layout: "dial", tap_action });
    const run = vi.fn();
    card.addEventListener("hass-action", (ev) =>
      run((ev as CustomEvent).detail),
    );
    find(card, ".background")!.dispatchEvent(
      new CustomEvent("action", { detail: { action: "tap" } }),
    );
    expect(run).toHaveBeenCalledWith({
      config: { entity: "sensor.gato_estado", tap_action },
      action: "tap",
    });
  });

  it("draws the graph from the history of a sensor without a log", async () => {
    const hass = makeHass();
    vi.mocked(hass.callWS).mockResolvedValue({
      "sensor.gato_comido": [
        { s: "0", lu: Date.UTC(2026, 11, 24, 3) / 1000 },
        { s: "8", lu: Date.UTC(2026, 11, 24, 12) / 1000 },
      ],
    });
    const card = await mount(
      { layout: "graph", entities: { eaten: "sensor.gato_comido" } },
      hass,
    );
    await vi.waitFor(() =>
      expect(card.shadowRoot!.querySelectorAll(".bar")).toHaveLength(24),
    );
    const bar = card.shadowRoot!.querySelectorAll<HTMLElement>(".bar")[9];
    expect(bar.title).toBe("09:00: 8 g");
    expect(bar.style.height).toBe("100%");
  });

  it("explains what is missing instead of failing", async () => {
    const warning = async (config: Partial<FeederCardConfig>) =>
      text(await mount(config), "hui-warning");
    expect(await warning({})).toBe("Choose a feeder or its entities");
    expect(await warning({ device: "gone" })).toBe(
      "This feeder no longer exists",
    );
    expect(await warning({ entities: { eaten: "sensor.gone" } })).toBe(
      "ui.card.common.entity_not_found",
    );
  });

  it("rejects options it can't draw", () => {
    const card = document.createElement(
      "xiaomi-pet-feeder-card",
    ) as XiaomiPetFeederCard;
    const set = (config: object) => () =>
      card.setConfig({ type, ...config } as FeederCardConfig);
    expect(set({ layout: "nope" })).toThrow(/layout/);
    expect(set({ entities: ["sensor.a"] })).toThrow(/entities/);
    expect(set({ entities: { problems: "binary_sensor.a" } })).toThrow(
      /problems/,
    );
  });

  it("draws again only for its own entities", async () => {
    const hass = makeHass();
    const card = await mount({ device: DEVICE }, hass);
    const update = vi.spyOn(card as any, "render");
    const states = { ...hass.states };
    card.hass = { ...hass, states };
    await card.updateComplete;
    expect(update).not.toHaveBeenCalled();
    const bowl = { ...states["sensor.gato_cuenco"]!, state: "20" };
    card.hass = { ...hass, states: { ...states, [bowl.entity_id]: bowl } };
    await card.updateComplete;
    expect(update).toHaveBeenCalledOnce();
  });

  it("is offered for the feeder's entities only", () => {
    const entry = window.customCards!.find(
      (card) => card.type === "xiaomi-pet-feeder-card",
    )!;
    const suggest = (id: string) => entry.getEntitySuggestion!(makeHass(), id);
    expect(suggest("sensor.gato_comido")).toHaveLength(LAYOUTS.length);
    expect(suggest("sun.sun")).toBeNull();
  });
});
