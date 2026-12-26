/** The card's options, their defaults and what each layout can show. */
import type { ActionConfig, EntityName, LovelaceCardConfig } from "./ha/types";

export const DOMAIN = "xiaomi_pet_feeder";
export const CARD_TYPE = "xiaomi-pet-feeder-card";
export const EDITOR_TYPE = `${CARD_TYPE}-editor`;

export const LAYOUTS = ["tile", "overview", "dial", "graph", "day"] as const;
export type Layout = (typeof LAYOUTS)[number];

/** What an entity is for in the card. */
export const ROLES = [
  "status",
  "bowl",
  "eaten",
  "goal",
  "progress",
  "next",
  "log",
  "plan",
  "portions",
  "feed",
] as const;
export type Role = (typeof ROLES)[number];

export type FeederEntities = Partial<Record<Role, string>> & {
  /** Binary sensors that show an alert while they are on. */
  problems?: string[];
};

export const ELEMENTS = [
  "icon",
  "name",
  "state",
  "bowl",
  "eaten",
  "goal",
  "progress",
  "next",
  "graph",
  "plan",
  "meals",
  "portions",
  "feed",
] as const;
export type Element = (typeof ELEMENTS)[number];

export const PORTION_CONTROLS = ["buttons", "select", "slider"] as const;
export type PortionsControl = (typeof PORTION_CONTROLS)[number];

/** What the arc of the dial measures. */
export const DIAL_VALUES = ["goal", "progress"] as const;
export type DialValue = (typeof DIAL_VALUES)[number];

export const APPEARANCES = ["card", "plain"] as const;
export type Appearance = (typeof APPEARANCES)[number];

export type ShowOptions = Partial<Record<`show_${Element}`, boolean>>;

export interface FeederCardConfig extends LovelaceCardConfig, ShowOptions {
  layout?: Layout;
  /** A feeder of the integration: the card finds its entities. */
  device?: string;
  /** Or the entities one by one, from any integration. */
  entities?: FeederEntities;
  /** With a device: a goal other than the food scheduled for today. */
  goal_entity?: string;
  dial_value?: DialValue;
  name?: EntityName;
  icon?: string;
  color?: string;
  appearance?: Appearance;
  portions_control?: PortionsControl;
  action_name?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
  icon_tap_action?: ActionConfig;
  icon_hold_action?: ActionConfig;
  icon_double_tap_action?: ActionConfig;
}

/** The options that say where the data comes from. */
export type SourceConfig = Pick<
  FeederCardConfig,
  "device" | "entities" | "goal_entity"
> & { type?: string };

/** Elements each layout can show, and whether it does by default. */
const LAYOUT_ELEMENTS: Record<Layout, Partial<Record<Element, boolean>>> = {
  tile: {
    icon: true,
    name: true,
    state: true,
    bowl: true,
    eaten: true,
    goal: false,
    progress: false,
    next: false,
    portions: true,
    feed: true,
  },
  overview: {
    icon: true,
    name: true,
    state: true,
    bowl: true,
    eaten: true,
    goal: true,
    progress: true,
    next: true,
    plan: false,
    meals: false,
    portions: true,
    feed: true,
  },
  dial: {
    name: true,
    state: true,
    bowl: true,
    eaten: true,
    goal: true,
    progress: true,
    next: true,
    plan: false,
    meals: false,
    portions: true,
    feed: true,
  },
  graph: {
    icon: true,
    name: true,
    state: true,
    bowl: true,
    eaten: true,
    goal: false,
    progress: false,
    next: true,
    graph: true,
    plan: false,
    meals: false,
    portions: true,
    feed: true,
  },
  day: {
    icon: true,
    name: true,
    state: true,
    bowl: true,
    eaten: true,
    goal: true,
    progress: true,
    next: true,
    plan: true,
    meals: true,
    portions: true,
    feed: true,
  },
};

export const layoutOf = (config: FeederCardConfig): Layout =>
  config.layout ?? "tile";

export const elementsOf = (layout: Layout): Element[] =>
  ELEMENTS.filter((element) => element in LAYOUT_ELEMENTS[layout]);

export const shownByDefault = (layout: Layout, element: Element): boolean =>
  LAYOUT_ELEMENTS[layout][element] ?? false;

/** Whether the layout has the element and the options leave it visible. */
export const isShown = (config: FeederCardConfig, element: Element): boolean =>
  element in LAYOUT_ELEMENTS[layoutOf(config)] &&
  (config[`show_${element}`] ?? shownByDefault(layoutOf(config), element));

export const portionsControlOf = (config: FeederCardConfig): PortionsControl =>
  config.portions_control ??
  (layoutOf(config) === "overview" ? "select" : "buttons");

const isOneOf = (value: unknown, values: readonly string[]): boolean =>
  value === undefined || values.includes(value as string);

/** Throws, as Home Assistant expects, for options the card can't draw. */
export const assertConfig = (config: FeederCardConfig): void => {
  if (!isOneOf(config.layout, LAYOUTS)) {
    throw new Error(`"layout" must be one of: ${LAYOUTS.join(", ")}`);
  }
  if (!isOneOf(config.portions_control, PORTION_CONTROLS)) {
    throw new Error(
      `"portions_control" must be one of: ${PORTION_CONTROLS.join(", ")}`,
    );
  }
  if (!isOneOf(config.appearance, APPEARANCES)) {
    throw new Error(`"appearance" must be one of: ${APPEARANCES.join(", ")}`);
  }
  if (!isOneOf(config.dial_value, DIAL_VALUES)) {
    throw new Error(`"dial_value" must be one of: ${DIAL_VALUES.join(", ")}`);
  }
  if (config.device !== undefined && typeof config.device !== "string") {
    throw new Error('"device" must be the ID of a device');
  }
  const { entities } = config;
  if (
    entities !== undefined &&
    (typeof entities !== "object" ||
      entities === null ||
      Array.isArray(entities))
  ) {
    throw new Error(
      `"entities" must have one entity for each of: ${ROLES.join(", ")}`,
    );
  }
  if (entities?.problems !== undefined && !Array.isArray(entities.problems)) {
    throw new Error('"entities.problems" must be a list of binary sensors');
  }
};
