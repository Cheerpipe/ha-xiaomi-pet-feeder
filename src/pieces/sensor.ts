/** The look of the native sensor card: header, big reading and rows. */
import { css, html, nothing } from "lit";
import { classMap } from "lit/directives/class-map.js";
import { showMoreInfo } from "../ha/actions";
import type { HassEntity } from "../ha/types";

/** Heights in pixels, for the rows of a sections view. */
export const HEADER = 40;
export const READING = 40;
export const ROW = 24;

export const renderSensorHeader = (name?: string, icon?: unknown) =>
  name || icon
    ? html`
        <div class="header">
          ${name ? html`<span class="name">${name}</span>` : nothing}
          ${icon ?? nothing}
        </div>
      `
    : nothing;

export interface SensorRow {
  stateObj: HassEntity;
  label: string;
  text: string;
  icon?: string;
  alert?: boolean;
}

export const renderSensorRows = (
  { host }: { host: HTMLElement },
  rows: SensorRow[],
) =>
  rows.length
    ? html`
        <div class="rows">
          ${rows.map(
            (row) => html`
              <button
                type="button"
                class=${classMap({ row: true, alert: Boolean(row.alert) })}
                @click=${(ev: Event) => {
                  ev.stopPropagation();
                  showMoreInfo(host, row.stateObj.entity_id);
                }}
              >
                <ha-state-icon
                  .icon=${row.icon}
                  .stateObj=${row.stateObj}
                ></ha-state-icon>
                <span class="label">${row.label}</span>
                <span class="value">${row.text}</span>
              </button>
            `,
          )}
        </div>
      `
    : nothing;

export const sensorStyles = css`
  @layer feeder {
    .header {
      flex: none;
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
      flex: none;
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
      font-size: var(--ha-font-size-m);
      line-height: 20px;
      text-align: start;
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
  }
`;
