import { describe, expect, it } from "vitest";
import { en, type TranslationKey } from "../src/localize/en";
import { LANGUAGES, localize } from "../src/localize/localize";

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe("translations", () => {
  it("covers the languages of the integration", () => {
    expect(Object.keys(LANGUAGES).sort()).toEqual(
      ["de", "en", "es", "fr", "it", "pt", "pt-BR"].sort(),
    );
  });

  it.each(Object.keys(LANGUAGES))("has every text in %s", (language) => {
    const texts = LANGUAGES[language];
    expect(Object.keys(texts).sort()).toEqual(Object.keys(en).sort());
    for (const key of Object.keys(en) as TranslationKey[]) {
      expect(texts[key], key).toBeTruthy();
      expect(placeholders(texts[key]), key).toEqual(placeholders(en[key]));
    }
  });

  it("falls back to the language without region, and to English", () => {
    const feed = (language: string) => localize({ language }, "card.feed");
    expect(feed("es-419")).toBe("Alimentar");
    expect(feed("de")).toBe("Füttern");
    expect(feed("ja")).toBe("Feed");
    const eaten = (language: string) =>
      localize({ language }, "editor.source.device");
    expect(eaten("pt")).toBe("Comedouro");
    expect(eaten("pt-BR")).toBe("Alimentador");
  });
});
