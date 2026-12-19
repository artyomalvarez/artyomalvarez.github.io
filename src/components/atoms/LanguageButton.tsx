import { FaGlobe } from "react-icons/fa6";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./language-button.css";

export const LanguageButton = () => {
  const { lang, toggleLang } = useLanguage();
  const labels = translations[lang].languageButton;

  return (
    <button
      type="button"
      className="lang-button"
      aria-label={lang === "es" ? labels.ariaToEn : labels.ariaToEs}
      onClick={toggleLang}
    >
      <FaGlobe className="lang-button-icon" aria-hidden="true" />
      <span className={lang === "es" ? "is-active" : ""}>ES</span>
      <span className="lang-sep" aria-hidden="true">
        /
      </span>
      <span className={lang === "en" ? "is-active" : ""}>EN</span>
    </button>
  );
};
