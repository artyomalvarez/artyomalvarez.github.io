import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./contact.css";

const linkedInUrl =
  "https://www.linkedin.com/in/juan-jose-alvarez-manjarrez-203976405/";
const githubUrl = "https://github.com/artyomalvarez";
const mailUrl = "mailto:alvarezmanjarrezjuanjose@gmail.com";

export const Contact = () => {
  const { lang } = useLanguage();
  const t = translations[lang].contact;

  return (
    <section className="section contact" id="contact">
      <p className="section-kicker">{t.kicker}</p>
      <h2 className="section-title">{t.title}</h2>

      <div className="contact-card">
        <p className="contact-card-text">
          {t.bodyBefore}
          <strong>{t.bodyStrong}</strong>
          {t.bodyAfter}
        </p>

        <div className="contact-channels">
          <a href={mailUrl} className="contact-channel-btn is-mail">
            <img src="/icons/Gmail_white.png" alt="" />
            <span>{t.emailBtn}</span>
          </a>
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-channel-btn is-linkedin"
          >
            <img src="/icons/LinkedIN_white.svg" alt="" />
            <span>LinkedIn</span>
          </a>
        </div>

        <ul className="contact-meta-list">
          <li>
            <strong>{t.meta.emailLabel}</strong>{" "}
            <a href={mailUrl}>alvarezmanjarrezjuanjose@gmail.com</a>
          </li>
          <li>
            <strong>{t.meta.locationLabel}</strong> {t.meta.locationValue}
          </li>
          <li>
            <strong>{t.meta.languagesLabel}</strong> {t.meta.languagesValue}
          </li>
          <li>
            <strong>{t.meta.focusLabel}</strong> {t.meta.focusValue}
          </li>
        </ul>
      </div>

      <div className="contact-footer">
        <div className="social-icons">
          <a
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="is-linkedin"
            aria-label={t.linkedinAria}
          >
            <img src="/icons/LinkedIN_white.svg" alt="" />
          </a>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="is-github"
            aria-label={t.githubAria}
          >
            <img src="/icons/Github_white.png" alt="" />
          </a>
        </div>
        <p>Juan José Alvarez Manjarrez © 2026</p>
      </div>
    </section>
  );
};
