/**
 * Built on the variables of the native cards, so themes apply as they do to
 * a tile. Everything is in a cascade layer: styles outside of one always win,
 * so a rule added with UIX needs no `!important` nor a longer selector.
 */
import { css } from "lit";

export const cardStyles = css`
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

    /* Header of the tile and the overview */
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
    .bare,
    .dial .content,
    .graph .content {
      flex: 1;
      min-height: 0;
      padding: 12px;
    }
    /* Height to spare, as in a popup, goes around the content, not into it. */
    .bare,
    .dial .content {
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) {
      justify-content: center;
    }
    :is(.tile, .overview).fixed-height:not(.has-day) ha-tile-container {
      flex: 0 1 var(--natural-height);
    }
    .title,
    .header,
    .reading,
    .state-line {
      flex: none;
    }
    .has-day .content {
      justify-content: flex-start;
    }
    .plain .content {
      padding-inline: 0;
    }
    .content button,
    .portions > *:not(.legend),
    .feed {
      pointer-events: auto;
    }

    /* Portions and feed button */
    .controls {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .controls > * {
      flex: 1 1 130px;
      min-width: 0;
    }
    .overview .controls,
    .dial .controls {
      flex-direction: column;
      flex-wrap: nowrap;
    }
    .overview .controls > *,
    .dial .controls > * {
      flex: none;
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
    ha-control-number-buttons {
      --control-number-buttons-border-radius: var(--feature-border-radius);
      --control-number-buttons-focus-color: var(--feature-color);
    }
    ha-control-select {
      --control-select-color: var(--feature-color);
      --control-select-padding: 0;
      --control-select-thickness: var(--feature-height);
      --control-select-border-radius: var(--feature-border-radius);
      --control-select-button-border-radius: var(--feature-border-radius);
    }
    ha-control-slider {
      --control-slider-color: var(--feature-color);
      --control-slider-background: var(--feature-color);
      --control-slider-background-opacity: 0.2;
      --control-slider-thickness: var(--feature-height);
      --control-slider-border-radius: var(--feature-border-radius);
    }
    .feed {
      width: auto;
      height: var(--feature-height);
      --control-button-border-radius: var(--feature-border-radius);
      --control-button-focus-color: var(--feature-color);
      --control-button-background-color: var(
        --feeder-button-color,
        var(--feature-color)
      );
    }
    .feed .label {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-width: 0;
      white-space: nowrap;
    }
    .feed ha-state-icon {
      color: var(--feeder-button-color, var(--feature-color));
    }
    .feed[disabled] ha-state-icon {
      color: inherit;
    }

    /* Overview */
    .metrics {
      display: flex;
      gap: 8px;
    }
    .metric {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      padding: 0 4px;
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      color: inherit;
      text-align: start;
      cursor: pointer;
      overflow: hidden;
      outline: none;
      --ha-ripple-color: var(--tile-color);
    }
    .metric:focus-visible,
    .row:focus-visible,
    .goal:focus-visible,
    .entry:focus-visible {
      box-shadow: 0 0 0 2px var(--tile-color);
    }
    .metric span {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .metric .value {
      font-size: var(--ha-font-size-2xl);
      line-height: 28px;
    }
    .metric .label {
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }

    /* Daily plan */
    ha-card.has-day {
      --feeder-list-height: 240px;
    }
    .goal {
      padding: 0;
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      color: inherit;
      cursor: pointer;
      outline: none;
    }
    .track {
      display: block;
      height: 8px;
      margin: 0 4px;
      border-radius: 4px;
      overflow: hidden;
      background: color-mix(
        in srgb,
        var(--feeder-goal-color, var(--tile-color)) 20%,
        transparent
      );
    }
    .fill {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--feeder-goal-color, var(--tile-color));
      transition: width 300ms ease-in-out;
    }
    .entries {
      flex: none;
      max-height: var(--feeder-list-height);
      display: grid;
      grid-template-columns: auto auto 1fr auto;
      grid-auto-rows: 28px;
      column-gap: 12px;
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      pointer-events: auto;
    }
    /* The header keeps its height and the list takes what is left. */
    .has-day.fixed-height [slot="features"] {
      flex: 1000 1 auto;
    }
    .has-day.fixed-height .entries {
      flex: 1 1 0;
      min-height: 56px;
      max-height: calc(var(--entries) * 28px);
    }
    /* Shares the height with the dial or the graph. */
    :is(.dial, .graph).fixed-height .entries {
      flex-basis: 140px;
    }
    p.empty {
      flex: 1;
      margin: 0;
      padding: 0 4px;
      color: var(--secondary-text-color);
    }
    .entry {
      display: grid;
      grid-template-columns: subgrid;
      grid-column: 1 / -1;
      align-items: center;
      padding: 0 4px;
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      color: inherit;
      text-align: start;
      cursor: pointer;
      outline: none;
      --mdc-icon-size: 18px;
    }
    .entry .time {
      font-variant-numeric: tabular-nums;
      color: var(--secondary-text-color);
    }
    /* What is still to come stands out from what already happened. */
    .entry:not(.pending, .failed) {
      color: var(--secondary-text-color);
    }
    .entry.pending {
      font-weight: var(--ha-font-weight-medium);
    }
    .entry .label {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .entry .value {
      text-align: end;
      white-space: nowrap;
    }
    .entry ha-svg-icon {
      color: var(--secondary-text-color);
    }
    .entry.dispensed ha-svg-icon,
    .entry.manual ha-svg-icon {
      color: var(--tile-color);
    }
    .entry.failed ha-svg-icon {
      color: var(--feeder-error-color, var(--error-color));
    }
    .entry.skipped .value {
      text-decoration: line-through;
    }

    /* Dial */
    .title {
      margin: 0;
      padding: 0 18px;
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      font-weight: var(--ha-font-weight-normal);
      text-align: center;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .gauge-area {
      flex: 1 1 230px;
      min-height: 130px;
      /* No taller than the largest dial that fits: see .gauge */
      max-height: calc(min(100cqw, 320px) / 1.08);
      container-type: size;
      display: flex;
      align-items: flex-start;
      justify-content: center;
    }
    .gauge {
      position: relative;
      /* The arc leaves the bottom of its square empty. */
      width: min(100cqw, 108cqh, 320px);
      aspect-ratio: 1;
      flex: none;
      container-type: inline-size;
    }
    ha-control-circular-slider {
      width: 100%;
      --control-circular-slider-color: var(
        --feeder-dial-color,
        var(--tile-color)
      );
    }
    .alert ha-control-circular-slider {
      --control-circular-slider-color: var(--feeder-alert-color);
    }
    .gauge .info {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1.5cqw;
      font-size: clamp(12px, 6cqw, 16px);
      line-height: 1.4;
      --mdc-icon-size: 16px;
    }
    .gauge .info p {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 4px;
      white-space: nowrap;
    }
    .gauge .info .primary {
      font-weight: var(--ha-font-weight-medium);
    }
    .gauge ha-big-number {
      font-size: clamp(28px, 20cqw, 57px);
    }
    .gauge .foot {
      position: absolute;
      inset-inline: 0;
      bottom: 9%;
      text-align: center;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      color: var(--secondary-text-color);
    }
    @container (max-width: 190px) {
      .gauge .secondary ha-state-icon {
        display: none;
      }
    }
    .state-line {
      margin: 0;
      text-align: center;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      color: var(--secondary-text-color);
    }
    .alert .state-line {
      color: var(--primary-text-color);
      font-weight: var(--ha-font-weight-medium);
    }
    .stepper {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }
    .stepper ha-outlined-icon-button {
      --ha-icon-button-size: 48px;
    }
    .stepper .amount {
      min-width: 104px;
      text-align: center;
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      font-weight: var(--ha-font-weight-medium);
    }
    .stepper .amount small {
      display: block;
      font-size: var(--ha-font-size-s);
      line-height: 16px;
      font-weight: var(--ha-font-weight-normal);
      color: var(--secondary-text-color);
    }

    /* Graph, with the header of the native sensor card */
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 4px;
      font-size: var(--ha-font-size-l);
      line-height: 24px;
      font-weight: var(--ha-font-weight-medium);
      color: var(--secondary-text-color);
    }
    .header .name {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .header .icon {
      margin-inline-start: auto;
      color: var(--tile-color);
    }
    .alert .header .icon {
      color: var(--feeder-alert-color);
    }
    .reading {
      padding: 0 4px;
      font-size: var(--ha-font-size-3xl);
      line-height: 32px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .reading .unit {
      font-size: var(--ha-font-size-l);
      color: var(--secondary-text-color);
    }
    .chart {
      flex: 1 1 110px;
      min-height: 60px;
      display: flex;
      flex-direction: column;
      padding: 0 4px;
    }
    .bars {
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: flex-end;
      gap: 2px;
      border-bottom: 1px solid var(--divider-color);
    }
    .bar {
      flex: 1;
      min-width: 0;
      border-radius: 3px 3px 0 0;
      background: var(--feeder-bar-color, var(--tile-color));
      transition: height 300ms ease-in-out;
      pointer-events: auto;
    }
    .axis {
      position: relative;
      height: 20px;
      font-size: var(--ha-font-size-s);
      line-height: 20px;
      color: var(--secondary-text-color);
    }
    .axis span {
      position: absolute;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    .axis span:first-child {
      transform: none;
    }
    .rows {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .row {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      min-height: 24px;
      padding: 0 4px;
      border: none;
      background: none;
      border-radius: var(--ha-border-radius-md);
      font: inherit;
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      color: inherit;
      text-align: start;
      cursor: pointer;
      outline: none;
    }
    .row ha-state-icon {
      color: var(--state-icon-color);
      --mdc-icon-size: 22px;
    }
    .row.alert ha-state-icon {
      color: var(--feeder-alert-color);
    }
    .row .label {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* Half a section wide. */
    @container (max-width: 240px) {
      .stepper {
        justify-content: space-between;
        gap: 0;
      }
      .stepper ha-outlined-icon-button {
        --ha-icon-button-size: 36px;
      }
      .stepper .amount {
        min-width: 0;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
        white-space: nowrap;
      }
      .entries {
        grid-template-columns: auto auto 1fr;
        column-gap: 8px;
      }
      .entry .label {
        display: none;
      }
      .axis span:nth-child(even) {
        display: none;
      }
      .metrics {
        flex-direction: column;
        gap: 4px;
      }
      .metric {
        flex: none;
        display: flex;
        flex-direction: row-reverse;
        justify-content: space-between;
        gap: 8px;
      }
      .metric .value {
        flex: none;
        font-size: var(--ha-font-size-m);
        line-height: 20px;
      }
      .metric .label {
        line-height: 20px;
      }
    }

    /* Axis positions and rotations have no meaning of their own in RTL. */
    .bars,
    .axis {
      direction: ltr;
    }

    @media (prefers-reduced-motion: reduce) {
      .dispensing .icon {
        animation: none;
      }
      .bar,
      .fill,
      ha-card {
        transition: none;
      }
    }
  }
`;
