/**
 * Built on the variables of the native cards, so themes apply as they do to
 * a tile. Everything is in a cascade layer: styles outside of one always win,
 * so a rule added with UIX needs no `!important` nor a longer selector.
 *
 * Each piece and each layout has its own styles next to its markup. They go
 * in this order: the card, the pieces, and the layouts that adjust them.
 */
import { css, type CSSResultGroup } from "lit";
import { LAYOUT } from "./layouts";
import { controlsStyles } from "./pieces/controls";
import { goalStyles } from "./pieces/goal";
import { headerStyles } from "./pieces/header";
import { logStyles } from "./pieces/log";
import { metricsStyles } from "./pieces/metrics";

const baseStyles = css`
  @layer feeder {
    :host {
      display: block;
      height: 100%;
      --feature-height: 42px;
      --feature-border-radius: var(
        --ha-card-features-border-radius,
        var(--ha-border-radius-lg)
      );
    }
    ha-card {
      --tile-color: var(--feeder-color, var(--primary-color));
      --feeder-alert-color: var(--feeder-warning-color, var(--warning-color));
    }
    ha-card.error {
      --feeder-alert-color: var(--feeder-error-color, var(--error-color));
    }
    ha-card.unavailable {
      --tile-color: var(--state-unavailable-color);
    }
    ha-card {
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      transition:
        box-shadow 180ms ease-in-out,
        border-color 180ms ease-in-out;
      --feature-color: var(--tile-color);
    }
    @media (prefers-reduced-motion: reduce) {
      ha-card {
        transition: none;
      }
    }
    ha-card:has(ha-tile-container[focused]),
    ha-card:has(> .background:focus-visible) {
      border-color: var(--tile-color);
      box-shadow:
        var(--ha-card-box-shadow, 0 0 0 0 transparent),
        0 0 0 1px var(--tile-color);
    }
    ha-card.plain {
      --ha-card-background: transparent;
      --ha-card-border-width: 0px;
      background: none;
      border: none;
      box-shadow: none;
      border-radius: 0;
    }

    /* Everything below the header, or the whole card without one. */
    .content {
      container-type: inline-size;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      box-sizing: border-box;
      pointer-events: none;
    }
    ha-card.plain .content {
      padding-inline: 0;
    }

    /* The readings are buttons that open their entity. */
    :where(.content button) {
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      color: inherit;
      cursor: pointer;
      outline: none;
      pointer-events: auto;
    }
    .content button:focus-visible {
      box-shadow: 0 0 0 2px var(--tile-color);
    }

    .legend {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      white-space: nowrap;
      padding: 0 4px 4px;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    .legend span:first-child {
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
`;

export const cardStyles: CSSResultGroup = [
  baseStyles,
  headerStyles,
  controlsStyles,
  metricsStyles,
  goalStyles,
  logStyles,
  ...Object.values(LAYOUT).flatMap(({ styles }) => styles ?? []),
];
