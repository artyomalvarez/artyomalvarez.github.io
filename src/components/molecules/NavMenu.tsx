import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./nav-menu.css";

type NavMenuProps = {
  isOpen: boolean;
  onNavigate: () => void;
};

export const NavMenu = ({ isOpen, onNavigate }: NavMenuProps) => {
  const { lang } = useLanguage();
  const t = translations[lang].nav;

  const links = [
    { href: "#inicio", label: t.links.inicio },
    { href: "#about", label: t.links.about },
    { href: "#projects", label: t.links.projects },
    { href: "#skills", label: t.links.skills },
    { href: "#experience", label: t.links.experience },
    { href: "#contact", label: t.links.contact },
  ];

  return (
    <nav
      id="primary-navigation"
      className={`nav-shell${isOpen ? " is-open" : ""}`}
      aria-label={t.ariaLabel}
    >
      <button type="button" className="nav-close" onClick={onNavigate}>
        {t.close}
      </button>
      <ul className="nav-menu">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} onClick={onNavigate}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};
