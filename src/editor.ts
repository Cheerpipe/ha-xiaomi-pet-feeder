import { css, html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { assertConfig, EDITOR_TYPE, type FeederCardConfig } from "./config";
import {
  fieldHelper,
  fieldLabel,
  formSchema,
  fromForm,
  toForm,
  type FormData,
} from "./editor-form";
import { fireEvent } from "./ha/fire-event";
import type { FormSchema } from "./ha/form";
import type { HomeAssistant } from "./ha/types";

export class XiaomiPetFeederCardEditor extends LitElement {
  static override styles = css`
    ha-form {
      display: block;
      margin-bottom: 24px;
    }
  `;

  @property({ attribute: false }) accessor hass: HomeAssistant | undefined;

  @state() private accessor _config: FeederCardConfig | undefined;

  // A new schema redraws every selector, so it only changes with its inputs.
  private _schema?: { key: string; value: FormSchema[] };

  setConfig(config: FeederCardConfig): void {
    // An invalid option throws here, and HA offers the code editor.
    assertConfig(config);
    this._config = config;
  }

  protected override render() {
    if (!this.hass || !this._config) return nothing;
    return html`
      <ha-form
        .hass=${this.hass}
        .data=${toForm(this.hass, this._config)}
        .schema=${this._getSchema(this.hass, this._config)}
        .computeLabel=${this._label}
        .computeHelper=${this._helper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }

  private _getSchema(hass: HomeAssistant, config: FeederCardConfig) {
    const { source, layout, displayed_elements } = toForm(hass, config);
    const key = JSON.stringify([
      hass.language,
      source,
      layout,
      displayed_elements,
    ]);
    if (this._schema?.key !== key) {
      this._schema = { key, value: formSchema(hass, config) };
    }
    return this._schema.value;
  }

  private _label = (
    { name }: FormSchema,
    _data?: unknown,
    options?: { path?: string[] },
  ) => fieldLabel(this.hass!, name, options?.path);

  private _helper = ({ name }: FormSchema, options?: { path?: string[] }) =>
    fieldHelper(this.hass!, name, options?.path);

  private _valueChanged(ev: CustomEvent<{ value: FormData }>): void {
    ev.stopPropagation();
    if (!this.hass || !this._config) return;
    fireEvent(this, "config-changed", {
      config: fromForm(this.hass, this._config, ev.detail.value),
    });
  }
}

if (!customElements.get(EDITOR_TYPE)) {
  customElements.define(EDITOR_TYPE, XiaomiPetFeederCardEditor);
}
