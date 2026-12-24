import { describe, expect, it } from "vitest";
import type { FeederCardConfig } from "../src/config";
import { gridOptions, isTall, naturalHeight } from "../src/size";

const rows = (config: Partial<FeederCardConfig>) =>
  gridOptions({ type: "custom:xiaomi-pet-feeder-card", ...config }).rows;

describe("size in a sections view", () => {
  it("fits what each layout shows", () => {
    expect(rows({})).toBe(2);
    expect(rows({ show_portions: false, show_feed: false })).toBe(1);
    expect(rows({ grid_options: { columns: 6 } })).toBe(3);
    // Only the controls: they need more than one row with their padding.
    expect(
      rows({
        show_icon: false,
        show_name: false,
        show_state: false,
        show_bowl: false,
        show_eaten: false,
      }),
    ).toBe(2);
    expect(rows({ layout: "overview" })).toBe(4);
    expect(rows({ layout: "dial" })).toBe(7);
    expect(rows({ layout: "graph" })).toBe(6);
    expect(rows({ layout: "day" })).toBe(6);
    expect(rows({ layout: "dial", show_plan: true })).toBe(9);
  });

  it("has height to spare with one row more than it needs", () => {
    const config = {
      type: "custom:xiaomi-pet-feeder-card",
      layout: "dial",
    } as const;
    expect(isTall(config, naturalHeight(config))).toBe(false);
    expect(isTall(config, naturalHeight(config) + 63)).toBe(false);
    expect(isTall(config, naturalHeight(config) + 64)).toBe(true);
  });

  it.each(["dial", "day"] as const)("lets the %s layout shrink", (layout) => {
    const options = gridOptions({
      type: "custom:xiaomi-pet-feeder-card",
      layout,
    });
    expect(options.min_rows).toBeLessThan(options.rows as number);
  });
});
