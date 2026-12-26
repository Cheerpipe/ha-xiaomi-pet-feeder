import { assertConfig, EDITOR_TYPE, type FeederCardConfig } from "./config";
import {
  fieldHelper,
  fieldLabel,
  formSchema,
  fromForm,
  toForm,
  type FormData,
} from "./editor-form";
import { FormEditor } from "./form-editor";

export class XiaomiPetFeederCardEditor extends FormEditor<
  FeederCardConfig,
  FormData
> {
  protected override assertConfig = assertConfig;
  protected override toForm = toForm;
  protected override fromForm = fromForm;
  protected override schema = formSchema;
  protected override label = fieldLabel;
  protected override helper = fieldHelper;

  protected override schemaKey({
    source,
    layout,
    displayed_elements,
  }: FormData) {
    return [source, layout, displayed_elements];
  }
}

if (!customElements.get(EDITOR_TYPE)) {
  customElements.define(EDITOR_TYPE, XiaomiPetFeederCardEditor);
}
