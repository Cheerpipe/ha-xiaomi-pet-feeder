/** A visual editor made of Home Assistant's own form. */
import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { fireEvent } from "./ha/fire-event";
import type { FormSchema } from "./ha/form";
import type { HomeAssistant, LovelaceCardConfig } from "./ha/types";

export abstract class FormEditor<
  C extends LovelaceCardConfig,
  D extends object,
> extends LitElement {
  static override styles = css`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `;

  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  @state() protected accessor _config: C | undefined;

  // A new schema redraws every selector, so it only changes with its inputs.
  private _schema?: { key: string; value: FormSchema[] };

  /** Throws for an invalid option, and HA offers the code editor. */
  protected abstract assertConfig(config: C): void;
  protected abstract toForm(hass: HomeAssistant, config: C): D;
  protected abstract fromForm(hass: HomeAssistant, previous: C, form: D): C;
  protected abstract schema(hass: HomeAssistant, config: C): FormSchema[];
  /** The values that the schema depends on. */
  protected abstract schemaKey(form: D): unknown[];
  protected abstract label(
    hass: HomeAssistant,
    name: string,
    path?: string[],
  ): string;
  protected abstract helper(
    hass: HomeAssistant,
    name: string,
    path?: string[],
  ): string | undefined;

  setConfig(config: C): void {
    this.assertConfig(config);
    this._config = config;
  }

  protected override render() {
    if (!this.hass || !this._config) return nothing;
    const form = this.toForm(this.hass, this._config);
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${form}
        .schema=${this._getSchema(this.hass, this._config, form)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _getSchema(hass: HomeAssistant, config: C, form: D) {
    const key = JSON.stringify([hass.language, ...this.schemaKey(form)]);
    if (this._schema?.key !== key) {
      this._schema = { key, value: this.schema(hass, config) };
    }
    return this._schema.value;
  }

  private _label = (
    { name }: FormSchema,
    _data?: unknown,
    options?: { path?: string[] },
  ) => this.label(this.hass!, name, options?.path);

  private _helper = ({ name }: FormSchema, options?: { path?: string[] }) =>
    this.helper(this.hass!, name, options?.path);

  private _valueChanged(ev: CustomEvent<{ value: D }>): void {
    ev.stopPropagation();
    if (!this.hass || !this._config) return;
    fireEvent(this, "config-changed", {
      config: this.fromForm(this.hass, this._config, ev.detail.value),
    });
  }
}
