/**
 * Tap, hold and double tap, handled by Home Assistant: `<action-handler>`
 * detects the gesture and fires `action`; `hass-action` runs it.
 */
import type { ElementPart } from "lit";
import { noChange } from "lit";
import { Directive, directive } from "lit/directive.js";
import { fireEvent } from "./fire-event";
import type { ActionConfig } from "./types";

export type Gesture = "tap" | "hold" | "double_tap";

export interface ActionHandlerOptions {
  hasHold?: boolean;
  hasDoubleClick?: boolean;
}

export interface ActionsConfig {
  entity?: string;
  tap_action?: ActionConfig;
  hold_action?: ActionConfig;
  double_tap_action?: ActionConfig;
}

interface ActionHandlerElement extends HTMLElement {
  bind(element: Element, options?: ActionHandlerOptions): void;
}

const getActionHandler = (): ActionHandlerElement => {
  const existing = document.body.querySelector("action-handler");
  if (existing) return existing as ActionHandlerElement;
  const element = document.createElement("action-handler");
  document.body.appendChild(element);
  return element as ActionHandlerElement;
};

export const actionHandler = directive(
  class extends Directive {
    override update(part: ElementPart, [options]: [ActionHandlerOptions?]) {
      getActionHandler().bind?.(part.element, options);
      return noChange;
    }

    render(_options?: ActionHandlerOptions) {
      return noChange;
    }
  },
);

export const hasAction = (config?: ActionConfig): boolean =>
  config !== undefined && config.action !== "none";

export const runAction = (
  node: HTMLElement,
  config: ActionsConfig,
  action: Gesture,
): void => fireEvent(node, "hass-action", { config, action });

export const showMoreInfo = (node: HTMLElement, entityId: string): void =>
  fireEvent(node, "hass-more-info", { entityId });
