/** The readings side by side, each with its name below. */
import { css, html, nothing } from "lit";
import { eatenLabel, reading } from "../readings";
import type { Space } from "../rows";
import { moreInfo, text, type View } from "../view";

const METRICS = ["bowl", "eaten", "progress"] as const;

export const renderMetrics = (
  view: View,
  /** Whether the food eaten says the goal, when nothing else does. */
  { goal = false } = {},
) => {
  const metrics = METRICS.flatMap((element) => {
    const found = reading(view, element);
    return found ? [{ element, ...found }] : [];
  });
  if (!metrics.length) return nothing;
  return html`
    <div class="metrics">
      ${metrics.map(
        ({ element, stateObj, text: value }) => html`
          <button
            type="button"
            class="metric ${element}"
            @click=${moreInfo(view, stateObj.entity_id)}
          >
            <span class="value">${value}</span>
            <span class="label">
              ${
                element === "eaten" && goal
                  ? eatenLabel(view)
                  : text(view, `label.${element}`)
              }
            </span>
            <ha-ripple></ha-ripple>
          </button>
        `,
      )}
    </div>
  `;
};

export const metricsHeight = ({ has, narrow }: Space): number[] => {
  const metrics = has(...METRICS);
  if (!metrics) return [];
  return [narrow ? metrics * 24 - 4 : 44];
};

export const metricsStyles = css`
  @layer feeder {
    .metrics {
      display: flex;
      gap: 8px;
    }
    .metric {
      position: relative;
      flex: 1 1 0;
      min-width: 0;
      padding: 0 4px;
      text-align: start;
      overflow: hidden;
      --ha-ripple-color: var(--tile-color);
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
    @container (max-width: 240px) {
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
  }
`;
