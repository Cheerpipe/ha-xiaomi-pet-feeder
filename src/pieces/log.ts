/** What was fed and eaten today, and what is still to come. */
import { css, html, nothing } from "lit";
import { DAY_ICONS, dayEntries, type DayEntry } from "../day";
import { formatTime } from "../ha/format";
import { GAP, type Height, type Space } from "../rows";
import { moreInfo, shows, text, type View } from "../view";

/** Height of an entry, the same as in the styles below. */
const ENTRY = 28;

const amountOf = (view: View, { grams, portions }: DayEntry): string => {
  if (grams !== undefined) return `${grams} g`;
  if (!portions) return "";
  const unit = portions === 1 ? "card.portion" : "card.portions_unit";
  return `${portions} ${text(view, unit)}`;
};

export const renderLog = (view: View) => {
  const { hass, feeder } = view;
  const plan = shows(view, "plan");
  const meals = shows(view, "meals");
  if (!plan && !meals) return nothing;
  const entries = dayEntries(hass, feeder.entities, { plan, meals });
  if (!entries.length) {
    return html`<p class="empty">${text(view, "card.no_records")}</p>`;
  }
  return html`
    <div class="entries" style=${`--entries:${entries.length}`}>
      ${entries.map((entry) => {
        const label = text(view, entry.label);
        return html`
          <button
            type="button"
            class="entry ${entry.kind}"
            title=${label}
            @click=${moreInfo(view, entry.stateObj.entity_id)}
          >
            <span class="time">${formatTime(hass, entry.time)}</span>
            <ha-svg-icon .path=${DAY_ICONS[entry.kind]}></ha-svg-icon>
            <span class="label">${label}</span>
            <span class="value">${amountOf(view, entry)}</span>
          </button>
        `;
      })}
    </div>
  `;
};

/** Room for five entries, or for two at least; the rest scroll. */
export const logHeight = ({ has }: Space): Height =>
  has("plan", "meals")
    ? { height: 5 * ENTRY + GAP, minHeight: 2 * ENTRY + GAP }
    : { height: 0 };

export const logStyles = css`
  @layer feeder {
    ha-card.has-day {
      --feeder-list-height: 240px;
    }
    ha-card.has-day .content {
      justify-content: flex-start;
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
    /* With height to spare, a short list leaves the controls at the bottom. */
    .tall.has-day .controls {
      margin-top: auto;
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
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      text-align: start;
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
    @container (max-width: 240px) {
      .entries {
        grid-template-columns: auto auto 1fr;
        column-gap: 8px;
      }
      .entry .label {
        display: none;
      }
    }
  }
`;
