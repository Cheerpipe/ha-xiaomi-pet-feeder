/** The essentials, as a native tile. */
import { html } from "lit";
import { isUsable } from "../entities";
import type { HassEntity } from "../ha/types";
import { renderControls } from "../pieces/controls";
import { renderTileFrame } from "../pieces/header";
import { goalOf, reading, stateParts, statusLine } from "../readings";
import { HEADER, PADDING, stack } from "../rows";
import { shows, text, type View } from "../view";
import { rect, SOFT, STRONG, tileHeader } from "./preview";
import type { LayoutDefinition } from "./types";

/** Food eaten today, with the goal next to it: "31 of 40 g". */
const eatenOfGoal = (view: View, eaten: HassEntity): string => {
  const { hass } = view;
  const goal = goalOf(view);
  if (!goal) return hass.formatEntityState(eaten);
  const sameUnit =
    eaten.attributes.unit_of_measurement ===
    goal.attributes.unit_of_measurement;
  return text(view, "card.of_goal", {
    value: sameUnit
      ? stateParts(view, eaten).value
      : hass.formatEntityState(eaten),
    goal: hass.formatEntityState(goal),
  });
};

const READINGS = [
  ["bowl", "card.in_bowl"],
  ["eaten", "card.eaten_today"],
  ["progress", "card.progress"],
] as const;

/** Everything in a line, with what needs attention first. */
const secondaryLine = (view: View): string | undefined => {
  const { notice, next, unavailable } = view.feeder;
  const parts: string[] = [];
  if (notice && shows(view, "state")) parts.push(notice);
  if (!unavailable) {
    for (const [element, key] of READINGS) {
      const found = reading(view, element);
      if (!found) continue;
      const value =
        element === "eaten" && isUsable(found.stateObj)
          ? eatenOfGoal(view, found.stateObj)
          : found.text;
      parts.push(text(view, key, { value }));
    }
    if (next && shows(view, "next")) {
      parts.push(text(view, "card.next_feeding", { time: next }));
    }
  }
  return parts.length ? parts.join(" · ") : statusLine(view);
};

export const tile: LayoutDefinition = {
  render: (view) =>
    renderTileFrame(view, secondaryLine(view), html`${renderControls(view)}`),

  height: ({ has, controls }) => ({
    height:
      (has("icon", "name", "state", "bowl", "eaten", "progress", "next")
        ? HEADER
        : PADDING) + stack(controls),
  }),

  preview:
    tileHeader + rect(8, 42, 37, 10, SOFT, 3) + rect(49, 42, 37, 10, STRONG, 3),
};
