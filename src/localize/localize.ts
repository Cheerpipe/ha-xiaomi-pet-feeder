/**
 * The card's own texts. Anything Home Assistant already translates (the
 * editor's common options, states, names) comes from `hass` instead.
 */
import type { HomeAssistant } from "../ha/types";
import { de } from "./de";
import { en, type TranslationKey } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { pt } from "./pt";
import { ptBR } from "./pt-BR";

/** By Home Assistant's language codes; "es-419" falls back to "es". */
export const LANGUAGES: Record<string, Record<TranslationKey, string>> = {
  de,
  en,
  es,
  fr,
  it,
  pt,
  "pt-BR": ptBR,
};

export type { TranslationKey };

/** The user's language, for texts needed where there is no `hass`. */
const appLanguage = (): string => {
  const app = document.querySelector("home-assistant") as
    (HTMLElement & { hass?: Pick<HomeAssistant, "language"> }) | null;
  return (app?.hass?.language ?? document.documentElement.lang) || "en";
};

export const localize = (
  hass: Pick<HomeAssistant, "language"> | undefined,
  key: TranslationKey,
  values: Record<string, string | number> = {},
): string => {
  const language = hass?.language ?? appLanguage();
  const texts = LANGUAGES[language] ?? LANGUAGES[language.split("-")[0]] ?? en;
  return texts[key].replace(/\{(\w+)\}/g, (_, name) =>
    String(values[name] ?? ""),
  );
};
