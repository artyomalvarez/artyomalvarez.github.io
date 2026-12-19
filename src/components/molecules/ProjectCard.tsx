import type { CSSProperties, ReactNode } from "react";
import { SiGithub } from "react-icons/si";
import {
  FaArrowUpRightFromSquare,
  FaBuildingColumns,
  FaCalculator,
  FaCloudSunRain,
  FaGlobe,
  FaLayerGroup,
  FaLock,
  FaShieldHalved,
  FaStethoscope,
} from "react-icons/fa6";
import type { Project } from "../../data/projects";
import { useLanguage } from "../../i18n/languageContext";
import { translations } from "../../i18n/translations";
import "./project-card.css";

const projectIcons: Record<string, ReactNode> = {
  indivizia: <FaCalculator />,
  "file-sentinel": <FaShieldHalved />,
  atmosalert: <FaCloudSunRain />,
  firmeza: <FaLayerGroup />,
  "cooperativa-el-progreso": <FaBuildingColumns />,
  "veterinary-clinic": <FaStethoscope />,
  altea: <FaGlobe />,
};

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { lang } = useLanguage();
  const t = translations[lang].projects.card;
  const accentStyle = project.accent
    ? ({ "--project-accent": project.accent } as CSSProperties)
    : undefined;
  const primaryUrl = project.links.demo ?? project.links.github;
  const primaryLabel = project.links.demo ? t.viewProject : t.viewCode;
  const statusLabel = project.status ?? t.publicCode;
  const previewIcon = projectIcons[project.id] ?? <FaGlobe />;

  return (
    <article
      className={`project-card${project.featured ? " is-featured" : ""}`}
      style={accentStyle}
    >
      <div className="project-window-bar">
        <div className="project-window-left">
          <span className="window-dots" aria-hidden="true">
            <span className="dot is-red" />
            <span className="dot is-yellow" />
            <span className="dot is-green" />
          </span>
          {project.featured ? (
            <span className="project-card-featured">{t.featured}</span>
          ) : (
            project.previewTag && (
              <span className="project-window-tag">{project.previewTag}</span>
            )
          )}
        </div>

        <div className="project-window-actions">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="project-window-btn"
              aria-label={t.githubAria(project.title)}
              title="GitHub"
            >
              <SiGithub />
            </a>
          )}
          {project.links.demo && (
            <a
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="project-window-btn"
              aria-label={t.demoAria(project.title)}
              title={t.demo}
            >
              <FaArrowUpRightFromSquare />
            </a>
          )}
          {!project.links.github && !project.links.demo && (
            <span
              className="project-window-btn is-muted"
              title={t.privateRepoTitle}
              aria-label={t.privateRepoAria}
            >
              <FaLock />
            </span>
          )}
        </div>
      </div>

      <div className="project-card-main">
        <div className={`project-card-media${project.image ? " has-image" : ""}`}>
          {project.image ? (
            <img
              src={project.image}
              alt={t.screenshotAlt(project.title)}
              className="project-media-img"
            />
          ) : (
            <div className="project-media-fallback" aria-hidden="true">
              <div className="project-media-fallback-content">
                <span className="project-media-status">{statusLabel}</span>
                <div className="project-media-fallback-head">
                  <span className="project-media-fallback-icon">{previewIcon}</span>
                  {project.previewTag && (
                    <span className="project-media-fallback-tag">
                      {project.previewTag}
                    </span>
                  )}
                </div>
                {project.previewLines && (
                  <div className="project-media-fallback-lines">
                    <span>{project.previewLines[0]}</span>
                    <span>{project.previewLines[1]}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="project-media-scrim" aria-hidden="true" />

          {primaryUrl && (
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-media-cta"
              aria-label={`${primaryLabel}: ${project.title}`}
            >
              {primaryLabel}
            </a>
          )}
        </div>

        <div className="project-card-body">
          <h3>{project.title}</h3>
          <p className="project-role">
            <strong>{t.roleLabel}</strong> {project.role}
          </p>
          <p className="project-description">{project.description}</p>

          <ul className="project-tech" aria-label={t.stackAria(project.title)}>
            {project.technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>

          <div className="project-links">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.githubAria(project.title)}
              >
                <SiGithub aria-hidden="true" />
                <span>{t.code}</span>
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.demoAria(project.title)}
              >
                <FaArrowUpRightFromSquare aria-hidden="true" />
                <span>{t.demo}</span>
              </a>
            )}
            {!project.links.github && !project.links.demo && (
              <span className="project-links-soon">{t.inDevelopment}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
