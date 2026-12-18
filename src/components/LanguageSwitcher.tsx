import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGUAGES, type AppLanguage } from "../i18n";

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const active = (i18n.resolvedLanguage ?? "hu") as AppLanguage;

  return (
    <div
      className="lang-switch"
      role="group"
      aria-label={t("language.label")}
      data-active={active}
    >
      {/* Sliding highlight: moved with a CSS transform based on data-active */}
      <span className="lang-switch-thumb" aria-hidden="true" />
      {SUPPORTED_LANGUAGES.map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          className="lang-switch-btn"
          aria-pressed={active === code}
          title={t(`language.${code}`)}
          onClick={() => void i18n.changeLanguage(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
