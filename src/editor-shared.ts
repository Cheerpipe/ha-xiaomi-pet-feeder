/** Fields and texts that the editors of the cards have in common. */
import { APPEARANCES } from "./config";
import type { FormSchema } from "./ha/form";
import type { HomeAssistant } from "./ha/types";
import { localize, type TranslationKey } from "./localize/localize";

/** Whether the card has a device or a set of entities. */
export type Source = "device" | "entities";

/** Undefined, empty texts and empty lists: what clearing a field leaves. */
const isEmpty = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === "" ||
  (Array.isArray(value) && !value.length);

export const withoutEmpty = <T extends object>(value: T): T =>
  Object.fromEntries(
    Object.entries(value).filter(([, item]) => !isEmpty(item)),
  ) as T;

export const NUMERIC_DOMAINS = ["sensor", "number", "input_number"];

const ACTION_CONTEXT = { entity_id: "entity", area_id: "area" };

export const action = (name: string, default_action: string): FormSchema => ({
  name,
  selector: { ui_action: { default_action } },
  context: ACTION_CONTEXT,
});

export const nativeImage = (name: string) => ({
  src: `/static/images/form/${name}.svg`,
  src_dark: `/static/images/form/${name}_dark.svg`,
});

const APPEARANCE_IMAGES = {
  card: "markdown_card",
  plain: "markdown_text_only",
};

export const sourceField = (hass: HomeAssistant): FormSchema => ({
  name: "source",
  required: true,
  selector: {
    button_toggle: {
      options: (["device", "entities"] as const).map((value) => ({
        value,
        label: localize(hass, `editor.source.${value}`),
      })),
    },
  },
});

export const appearanceField = (hass: HomeAssistant): FormSchema => ({
  name: "appearance",
  required: true,
  selector: {
    select: {
      mode: "box",
      options: APPEARANCES.map((value) => ({
        value,
        label: localize(hass, `editor.appearance.${value}`),
        image: nativeImage(APPEARANCE_IMAGES[value]),
      })),
    },
  },
});

/** Texts of the native editors, so both read the same in every language. */
const NATIVE_LABELS: Record<string, string> = {
  name: "generic.name",
  icon: "generic.icon",
  color: "tile.color",
  content: "generic.content",
  interactions: "generic.interactions",
  tap_action: "generic.tap_action",
  hold_action: "generic.hold_action",
  double_tap_action: "generic.double_tap_action",
  icon_tap_action: "tile.icon_tap_action",
  icon_hold_action: "tile.icon_hold_action",
  icon_double_tap_action: "tile.icon_double_tap_action",
};

export const commonLabel = (hass: HomeAssistant, name: string): string => {
  const native = NATIVE_LABELS[name];
  return native
    ? hass.localize(`ui.panel.lovelace.editor.card.${native}`)
    : localize(hass, `editor.${name}` as TranslationKey);
};
