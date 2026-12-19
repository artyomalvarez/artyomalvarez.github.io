import { TechBadge } from "../atoms/TechBadge";
import { HeroButtons } from "../molecules/HeroButtons";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./hero.css";

export const Hero = () => {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <section className="hero" id="inicio">
      <div className="hero-text">
        <p className="hero-badge">{t.badge}</p>
        <h1>
          Juan José
          <span>Alvarez Manjarrez</span>
        </h1>
        <p className="hero-lead">{t.lead}</p>
        <p className="hero-p">
          {t.bioBeforeStack}
          <strong>{t.bioStack}</strong>
          {t.bioMid}
          <strong>{t.bioAppSec}</strong>
          {t.bioAfter}
        </p>
        <div className="hero-tags">
          <TechBadge variant="blue">C# · .NET</TechBadge>
          <TechBadge variant="purple">ASP.NET · EF Core</TechBadge>
          <TechBadge variant="yellow">AppSec · DevSecOps</TechBadge>
          <TechBadge variant="green">Product Owner</TechBadge>
          <TechBadge variant="orange">Barranquilla, CO</TechBadge>
        </div>
        <HeroButtons />
        <p className="hero-availability">
          <span className="hero-availability-dot" aria-hidden="true" />
          {t.availability}
        </p>
      </div>

      <div className="hero-portrait">
        <figure className="hero-frame">
          <img
            src="/img/juan-jose.jpg"
            alt={t.portraitAlt}
            width={1067}
            height={1600}
          />
          <figcaption>
            <span>Juan José Alvarez</span>
            <span className="hero-frame-status">
              <span className="hero-availability-dot" aria-hidden="true" />
              {t.statusAvailable}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};
