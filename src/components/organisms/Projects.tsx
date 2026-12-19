import { SiGithub } from "react-icons/si";
import { ProjectCard } from "../molecules/ProjectCard";
import { getProjects } from "../../data/projects";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./projects.css";

const currentStack = [
  "C#",
  ".NET 10",
  "EF Core",
  "PostgreSQL",
  "React 19",
  "TypeScript",
  "Hexagonal",
];

const dulcineaRepoUrl = "https://github.com/artyomalvarez/Dulcinea";

export const Projects = () => {
  const { lang } = useLanguage();
  const t = translations[lang].projects;
  const projectItems = getProjects(lang);

  return (
    <section className="section" id="projects">
      <p className="section-kicker">{t.kicker}</p>
      <h2 className="section-title">{t.title}</h2>

      <article className="current-project">
        <div className="current-project-bar">
          <div className="current-project-bar-left">
            <span className="window-dots" aria-hidden="true">
              <span className="dot is-red" />
              <span className="dot is-yellow" />
              <span className="dot is-green" />
            </span>
            <span className="current-project-kicker">{t.currentProject.kicker}</span>
          </div>
          <div className="current-project-bar-right">
            <span className="current-project-badge">
              <span className="current-project-live-dot" aria-hidden="true" />
              {t.currentProject.liveBadge}
            </span>
            <a
              href={dulcineaRepoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="current-project-repo-btn"
              aria-label={t.card.githubAria("Dulcinea")}
            >
              <SiGithub aria-hidden="true" />
              <span>{t.currentProject.repoLabel}</span>
            </a>
          </div>
        </div>

        <div className="current-project-layout">
          <div className="current-project-info">
            <h3>Dulcinea</h3>
            <p className="current-project-status">{t.currentProject.subtitle}</p>
            <ul className="current-project-done">
              {t.currentProject.done.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="current-project-panel">
            <div className="current-project-step">
              <p className="current-project-step-label">
                <span className="step-dot is-progress" aria-hidden="true" />
                {t.currentProject.inProgressLabel}
              </p>
              <p className="current-project-step-text">
                {t.currentProject.inProgressText}
              </p>
            </div>

            <div className="current-project-step">
              <p className="current-project-step-label">
                <span className="step-dot is-next" aria-hidden="true" />
                {t.currentProject.nextLabel}
              </p>
              <p className="current-project-step-text">
                {t.currentProject.nextText}
              </p>
            </div>

            <ul className="current-project-stack" aria-label="Dulcinea stack">
              {currentStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      <div className="projects-grid">
        {projectItems.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <p className="projects-upcoming">{t.upcoming}</p>
    </section>
  );
};
