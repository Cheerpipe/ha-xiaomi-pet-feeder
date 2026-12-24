/** The goal of the day, as a bar. */
import { css, html, nothing } from "lit";
import { styleMap } from "lit/directives/style-map.js";
import { goalPercent, stateOf } from "../feeder";
import { formatPercent } from "../ha/format";
import { goalOf } from "../readings";
import { moreInfo, text, type View } from "../view";

export const renderGoal = (view: View) => {
  const { hass, feeder } = view;
  const goal = goalOf(view);
  const percent = goalPercent(stateOf(hass, feeder.entities.eaten), goal);
  if (!goal || percent === undefined) return nothing;
  return html`
    <button type="button" class="goal" @click=${moreInfo(view, goal.entity_id)}>
      <span class="legend">
        <span>${text(view, "label.goal")}</span>
        <span>
          ${text(view, "card.percent_of_goal", {
            value: formatPercent(hass, percent),
            goal: hass.formatEntityState(goal),
          })}
        </span>
      </span>
      <span class="track">
        <span
          class="fill"
          style=${styleMap({ width: `${Math.min(100, percent)}%` })}
        ></span>
      </span>
    </button>
  `;
};

export const goalStyles = css`
  @layer feeder {
    .goal {
      padding: 0;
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
    @media (prefers-reduced-motion: reduce) {
      .fill {
        transition: none;
      }
    }
  }
`;
