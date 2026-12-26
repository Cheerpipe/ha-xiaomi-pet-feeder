import { FormEditor } from "../form-editor";
import {
  assertStatsConfig,
  STATS_EDITOR_TYPE,
  type StatsCardConfig,
} from "./config";
import {
  statsFieldHelper,
  statsFieldLabel,
  statsFromForm,
  statsSchema,
  statsToForm,
  type StatsFormData,
} from "./editor-form";

export class XiaomiPetFeederStatsCardEditor extends FormEditor<
  StatsCardConfig,
  StatsFormData
> {
  protected override assertConfig = assertStatsConfig;
  protected override toForm = statsToForm;
  protected override fromForm = statsFromForm;
  protected override schema = statsSchema;
  protected override label = statsFieldLabel;
  protected override helper = statsFieldHelper;

  protected override schemaKey(form: StatsFormData) {
    const { source, displayed_elements, days_control, days } = form;
    // The options to choose from include the days of the card. The slider of
    // the fixed days has no options, and must not be redrawn while it moves.
    return [source, displayed_elements, days_control ? days : "fixed"];
  }
}

if (!customElements.get(STATS_EDITOR_TYPE)) {
  customElements.define(STATS_EDITOR_TYPE, XiaomiPetFeederStatsCardEditor);
}
