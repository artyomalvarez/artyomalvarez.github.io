import { InfoCard } from "../molecules/InfoCard";
import { getEducationList } from "../../data/education";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./education-list.css";

export const EducationList = () => {
  const { lang } = useLanguage();
  const t = translations[lang].education;
  const localizedEducation = getEducationList(lang);

  return (
    <section className="section" id="education">
      <p className="section-kicker">{t.kicker}</p>
      <h2 className="section-title">{t.title}</h2>
      <div className="education-grid">
        {localizedEducation.map((edu) => (
          <div
            key={edu.id}
            className={edu.featured ? "education-featured" : "education-simple"}
          >
            <InfoCard
              title={edu.degree}
              subtitle={edu.institution}
              period={edu.period}
              description={edu.description}
              tags={edu.highlights}
              badgeText={edu.badgeText}
              badgeVariant={edu.badgeVariant}
            />
          </div>
        ))}
      </div>
    </section>
  );
};
