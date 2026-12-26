/** The card itself: its height, colors, frame and legends. */
import { css } from "lit";

export const baseStyles = css`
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
