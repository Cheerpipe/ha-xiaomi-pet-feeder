/** The feeder's entities as the texts of the card. */
import { DOMAIN } from "./config";
import { isUsable } from "./entities";
import { readGoal, stateOf } from "./feeder";
import type { HassEntity } from "./ha/types";
import { shows, text, type View } from "./view";

/** Shown where a reading would be; the status says why there is none. */
export const NO_VALUE = "—";

export interface Reading {
  stateObj: HassEntity;
  text: string;
}

/** An entity's state, unless its element is hidden or it has none. */
export const reading = (
  view: View,
  element: "bowl" | "eaten" | "progress",
): Reading | undefined => {
  const { hass, feeder } = view;
  const stateObj = stateOf(hass, feeder.entities[element]);
  if (!stateObj || !shows(view, element)) return undefined;
  return {
    stateObj,
    text: isUsable(stateObj) ? hass.formatEntityState(stateObj) : NO_VALUE,
  };
};

/** A state with its unit apart. */
export const stateParts = (
  { hass }: View,
  stateObj: HassEntity,
): { value: string; unit?: string } => {
  if (!isUsable(stateObj)) return { value: NO_VALUE };
  const parts = hass.formatEntityStateToParts(stateObj);
  const join = (type: string) =>
    parts
      .filter((part) => part.type === type)
      .map((part) => part.value)
      .join("");
  return { value: join("value"), unit: join("unit") || undefined };
};

/** The goal of the day, if there is one and the card shows it. */
export const goalOf = (view: View): HassEntity | undefined => {
  const stateObj = stateOf(view.hass, view.feeder.entities.goal);
  return shows(view, "goal") && readGoal(stateObj) ? stateObj : undefined;
};

/** "Eaten today", or "Eaten of 40 g" when there is a goal. */
export const eatenLabel = (view: View): string => {
  const goal = goalOf(view);
  return goal
    ? text(view, "label.eaten_of", { goal: view.hass.formatEntityState(goal) })
    : text(view, "label.eaten");
};

export interface Status {
  label: string;
  value: string;
  /** Both in a line; a state needs no label to be understood. */
  line: string;
}

/** What needs attention, or what comes next. */
export const statusOf = (view: View): Status | undefined => {
  const { notice, next, main, entities } = view.feeder;
  const state = (value: string): Status => ({
    label: text(view, "label.state"),
    value,
    line: value,
  });
  if (notice && shows(view, "state")) return state(notice);
  if (next && shows(view, "next")) {
    return {
      label: text(view, "label.next"),
      value: next,
      line: text(view, "card.next_feeding", { time: next }),
    };
  }
  return shows(view, "state") && entities.status
    ? state(view.hass.formatEntityState(main))
    : undefined;
};

export const statusLine = (view: View): string | undefined =>
  statusOf(view)?.line;

/** Whether it is an entity of the integration. */
export const isOurs = ({ hass }: View, stateObj: HassEntity): boolean =>
  hass.entities[stateObj.entity_id]?.platform === DOMAIN;

/** Helpers and templates often have no icon that says "bowl". */
export const bowlIcon = (
  view: View,
  stateObj: HassEntity | undefined,
): string | undefined => {
  if (!stateObj || isOurs(view, stateObj)) return undefined;
  const icon = view.hass.entities[stateObj.entity_id]?.icon;
  return icon ?? stateObj.attributes.icon ?? "mdi:bowl-mix";
};
