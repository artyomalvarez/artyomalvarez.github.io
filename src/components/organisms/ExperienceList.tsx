import { InfoCard } from "../molecules/InfoCard";
import { getExperiences } from "../../data/experience";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./experience-list.css";

export const ExperienceList = () => {
  const { lang } = useLanguage();
  const t = translations[lang].experience;
  const localizedExperiences = getExperiences(lang);

  return (
    <section className="section" id="experience">
      <p className="section-kicker">{t.kicker}</p>
      <h2 className="section-title">{t.title}</h2>
      <div className="experience-grid">
        {localizedExperiences.map((exp) => (
          <InfoCard
            key={exp.id}
            title={exp.role}
            subtitle={exp.company}
            period={exp.period}
            description={exp.description}
            tags={exp.technologies}
            badgeText={exp.badgeText}
            badgeVariant={exp.badgeVariant}
          />
        ))}
      </div>
    </section>
  );
};
