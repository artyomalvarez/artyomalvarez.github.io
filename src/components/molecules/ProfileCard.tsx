import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./profile-card.css";

export const ProfileCard = () => {
  const { lang } = useLanguage();
  const t = translations[lang].about.profileCard;

  return (
    <aside className="profile-card" aria-label={t.ariaLabel}>
      <p className="profile-card-kicker">{t.kicker}</p>
      <h3 className="profile-card-name">Juan José Alvarez Manjarrez</h3>
      <p className="profile-card-role">{t.role}</p>

      <dl className="profile-card-facts">
        {t.facts.map((fact) => (
          <div key={fact.label} className="profile-card-fact">
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <a className="profile-card-mail" href="mailto:alvarezmanjarrezjuanjose@gmail.com">
        alvarezmanjarrezjuanjose@gmail.com
      </a>
      <a
        className="profile-card-linkedin"
        href="https://www.linkedin.com/in/juan-jose-alvarez-manjarrez-203976405/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
    </aside>
  );
};
