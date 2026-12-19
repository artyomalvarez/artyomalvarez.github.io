import { ProfileCard } from "../molecules/ProfileCard";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./about.css";

export const About = () => {
  const { lang } = useLanguage();
  const t = translations[lang].about;

  return (
    <section className="section" id="about">
      <p className="section-kicker">{t.kicker}</p>
      <h2 className="section-title">{t.title}</h2>

      <div className="about-layout">
        <div className="about-content">
          {t.paragraphs.map((text, idx) => (
            <p key={idx} className="about-text">
              {text}
            </p>
          ))}

          <ul className="about-highlights" aria-label={t.highlightsAria}>
            {t.highlights.map((item) => (
              <li key={item.value}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="about-highlight-box">
            <p className="about-highlight-title">{t.nextTitle}</p>
            <p>{t.nextBody}</p>
          </div>
        </div>

        <ProfileCard />
      </div>
    </section>
  );
};
