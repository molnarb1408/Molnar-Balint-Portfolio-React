import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import hu from "./locales/hu.json";
import en from "./locales/en.json";

/**
 * Hungarian (hu.json) is the source of truth for the translation shape.
 * Every other locale must match it exactly: a missing key is a compile
 * error here, and an extra key is caught by `npm run i18n:check`.
 */
export type Translation = typeof hu;
const enChecked: Translation = en;

export const SUPPORTED_LANGUAGES = ["hu", "en"] as const;
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[number];
export const DEFAULT_LANGUAGE: AppLanguage = "hu";

export const resources = {
  hu: { translation: hu },
  en: { translation: enChecked },
} as const;

/** Keeps <html lang>, the tab title and the SEO / social meta tags in step with the active language. */
function syncDocument() {
  const lang = (i18n.resolvedLanguage ?? DEFAULT_LANGUAGE) as AppLanguage;
  document.documentElement.lang = lang;
  document.title = i18n.t("meta.title");

  const metaContent: Record<string, string> = {
    'meta[name="title"]': i18n.t("meta.title"),
    'meta[name="description"]': i18n.t("meta.description"),
    'meta[property="og:title"]': i18n.t("meta.title"),
    'meta[property="og:description"]': i18n.t("meta.ogDescription"),
  };
  for (const [selector, content] of Object.entries(metaContent)) {
    document.querySelector(selector)?.setAttribute("content", content);
  }
}

// Registered before init() so it also runs for the initially detected language.
i18n.on("languageChanged", syncDocument);

void i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    supportedLngs: [...SUPPORTED_LANGUAGES],
    // "en-US", "hu-HU" and friends resolve to "en" / "hu".
    nonExplicitSupportedLngs: true,
    load: "languageOnly",
    fallbackLng: DEFAULT_LANGUAGE,
    // Resources are bundled, so initialise synchronously: no untranslated first paint.
    initAsync: false,
    interpolation: { escapeValue: false }, // React already escapes
    detection: {
      // ?lng=en  →  saved choice  →  browser language
      order: ["querystring", "localStorage", "navigator"],
      lookupQuerystring: "lng",
      lookupLocalStorage: "lang",
      caches: ["localStorage"],
    },
  });

export default i18n;
