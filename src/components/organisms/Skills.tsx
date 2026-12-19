import { TechCard } from "../molecules/TechCard";
import { SoftSkillItem } from "../molecules/SkillCard";
import { getSkillCategories, getSoftSkills, mySkills } from "../../data/skills";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./skills.css";

const WindowDots = () => (
  <span className="skill-window-dots" aria-hidden="true">
    <span className="dot is-red" />
    <span className="dot is-yellow" />
    <span className="dot is-green" />
  </span>
);

export const Skills = () => {
  const { lang } = useLanguage();
  const t = translations[lang].skills;
  const categories = getSkillCategories(lang);
  const localizedSoftSkills = getSoftSkills(lang);

  return (
    <section className="section" id="skills">
      <p className="section-kicker">{t.kicker}</p>
      <h2 className="section-title">{t.title}</h2>
      <p className="section-intro">{t.intro}</p>

      <div className="skills-grid">
        <div className="skills-windows-grid">
          {categories.map((category) => {
            const skills = mySkills.filter((skill) => skill.category === category.id);

            return (
              <article
                key={category.id}
                className={`skill-window${category.isExploring ? " is-exploring" : ""}`}
              >
                <div className="skill-window-bar">
                  <WindowDots />
                  {category.badge && (
                    <span className="skill-window-badge">{category.badge}</span>
                  )}
                </div>

                <div className="skill-window-body">
                  <h3 className="skill-window-title">{category.title}</h3>
                  <div className="skill-pills-grid">
                    {skills.map((skill) => (
                      <TechCard
                        key={skill.id}
                        name={skill.name}
                        icon={skill.icon}
                        color={skill.color}
                        isExploring={category.isExploring}
                      />
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="skills-soft-wrap">
          <h3 className="skill-heading">{t.howIWork}</h3>
          <ul className="soft-list">
            {localizedSoftSkills.map((skill) => (
              <SoftSkillItem key={skill.title} skill={skill} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
