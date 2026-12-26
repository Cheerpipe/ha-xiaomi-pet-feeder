/** The frame of the native tile, with its icon and texts, and the taps. */
import { mdiExclamationThick } from "@mdi/js";
import { css, html, nothing, type TemplateResult } from "lit";
import type { FeederCardConfig } from "../config";
import { stateOf, type Feeder } from "../feeder";
import {
  actionHandler,
  hasAction,
  runAction,
  type ActionsConfig,
  type Gesture,
} from "../ha/actions";
import { bowlIcon } from "../readings";
import { shows, type View } from "../view";

type ActionEvent = CustomEvent<{ action: Gesture }>;

/** What the taps need of a card. */
interface Tappable {
  host: HTMLElement;
  config: Pick<
    FeederCardConfig,
    "tap_action" | "hold_action" | "double_tap_action"
  >;
  feeder: Pick<Feeder, "main" | "name">;
}

const run = (
  { host, feeder }: Tappable,
  ev: ActionEvent,
  actions: ActionsConfig,
) =>
  runAction(
    host,
    { entity: feeder.main.entity_id, ...actions },
    ev.detail.action,
  );

const cardAction = (view: Tappable) => (ev: ActionEvent) => {
  const { tap_action, hold_action, double_tap_action } = view.config;
  run(view, ev, { tap_action, hold_action, double_tap_action });
};

const iconAction = (view: View) => (ev: ActionEvent) => {
  const { config } = view;
  ev.stopPropagation();
  // Like the tile: a tap the icon has no action for belongs to the card.
  if (ev.detail.action === "tap" && !hasAction(config.icon_tap_action)) {
    cardAction(view)(ev);
    return;
  }
  run(view, ev, {
    tap_action: config.icon_tap_action,
    hold_action: config.icon_hold_action,
    double_tap_action: config.icon_double_tap_action,
  });
};

const isInteractive = (config: Tappable["config"]): boolean => {
  const { tap_action, hold_action, double_tap_action } = config;
  return (
    !tap_action || [tap_action, hold_action, double_tap_action].some(hasAction)
  );
};

const gestures = ({ hold_action, double_tap_action }: Tappable["config"]) => ({
  hasHold: hasAction(hold_action),
  hasDoubleClick: hasAction(double_tap_action),
});

/** Takes the taps in the layouts without the frame of the tile. */
export const renderBackground = (view: Tappable) => {
  const { config, feeder } = view;
  if (!isInteractive(config)) return nothing;
  return html`
    <div
      class="background"
      role="button"
      tabindex="0"
      aria-label=${feeder.name}
      @action=${cardAction(view)}
      ${actionHandler(gestures(config))}
    >
      <ha-ripple></ha-ripple>
    </div>
  `;
};

/** The icon of what is happening; otherwise the chosen one. */
export const renderIcon = (view: View) => {
  const { hass, config, feeder } = view;
  const { entities, main, alert, dispensing } = feeder;
  const busy = alert || dispensing;
  const stateObj = stateOf(hass, entities.bowl) ?? main;
  return html`
    <ha-state-icon
      slot="icon"
      class="icon"
      .icon=${busy ? undefined : (config.icon ?? bowlIcon(view, stateObj))}
      .stateObj=${alert?.stateObj ?? (dispensing ? main : stateObj)}
    ></ha-state-icon>
  `;
};

const renderTileIcon = (view: View) => {
  const { config, feeder } = view;
  return html`
    <ha-tile-icon
      slot="icon"
      .interactive=${
        !config.icon_tap_action ||
        [
          config.icon_tap_action,
          config.icon_hold_action,
          config.icon_double_tap_action,
        ].some(hasAction)
      }
      .accessibleLabel=${feeder.name}
      .actionHandlerOptions=${{
        hasHold: hasAction(config.icon_hold_action),
        hasDoubleClick: hasAction(config.icon_double_tap_action),
      }}
      @action=${iconAction(view)}
    >
      ${renderIcon(view)}
      ${
        feeder.alert
          ? html`
              <ha-tile-badge>
                <ha-svg-icon .path=${mdiExclamationThick}></ha-svg-icon>
              </ha-tile-badge>
            `
          : nothing
      }
    </ha-tile-icon>
  `;
};

/** The name and a line on top of the rest, or only the rest without them. */
export const renderTileFrame = (
  view: View,
  line: string | undefined,
  body: TemplateResult,
) => {
  const { config, feeder } = view;
  const name = shows(view, "name") ? feeder.name : undefined;
  const icon = shows(view, "icon");
  if (!icon && !name && !line) {
    return html`<div class="content bare">${body}</div>`;
  }
  return html`
    <ha-tile-container
      style=${`--natural-height:${view.naturalHeight}px`}
      .fixedInfoHeight=${view.fixedHeight}
      .interactive=${isInteractive(config)}
      .actionHandlerOptions=${gestures(config)}
      @action=${cardAction(view)}
    >
      ${icon ? renderTileIcon(view) : nothing}
      <ha-tile-info slot="info">
        ${name ? html`<span slot="primary">${name}</span>` : nothing}
        ${line ? html`<span slot="secondary">${line}</span>` : nothing}
      </ha-tile-info>
      <div slot="features" class="content">${body}</div>
    </ha-tile-container>
  `;
};

export const headerStyles = css`
  @layer feeder {
    ha-tile-icon {
      --tile-icon-color: var(--tile-color);
    }
    .alert ha-tile-icon {
      --tile-icon-color: var(--feeder-alert-color);
    }
    ha-tile-badge {
      position: absolute;
      top: 3px;
      inset-inline-end: 3px;
      --tile-badge-background-color: var(--feeder-alert-color);
    }
    .dispensing .icon {
      animation: pulse 2s ease-in-out infinite;
    }
    @keyframes pulse {
      50% {
        opacity: 0.4;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .dispensing .icon {
        animation: none;
      }
    }

    /* Height to spare, as in a popup, goes around the content, not into it. */
    .bare {
      flex: 1;
      min-height: 0;
      padding: 12px;
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) {
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) ha-tile-container {
      flex: 0 1 var(--natural-height);
    }

    /* The background takes the taps; only the controls stay above it. */
    .background {
      position: absolute;
      inset: 0;
      overflow: hidden;
      outline: none;
      border-radius: var(--ha-card-border-radius, var(--ha-border-radius-lg));
      -webkit-tap-highlight-color: transparent;
      --ha-ripple-color: var(--tile-color);
      --ha-ripple-hover-opacity: 0.04;
      --ha-ripple-pressed-opacity: 0.12;
    }
    .background[role="button"] {
      cursor: pointer;
    }
  }
`;
