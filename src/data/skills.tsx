// src/data/skills.tsx
import type { ReactNode } from "react";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiDotnet,
  SiFastapi,
  SiAngular,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiGit,
  SiGithub,
  SiPostman,
  SiLinux,
  SiDocker,
  SiGo,
  SiPhp,
  SiLaravel,
  SiKotlin,
  SiDart,
} from "react-icons/si";
import { TbBrandCSharp, TbBrandAzure } from "react-icons/tb";
import { FaCss3Alt } from "react-icons/fa6";
import { DiMsqlServer } from "react-icons/di";
import type { Language } from "../i18n/languageContext";

export type SkillCategoryId =
  | "languages"
  | "backend"
  | "frontend"
  | "data"
  | "cloud-tools"
  | "exploring";

export interface SkillCategory {
  id: SkillCategoryId;
  title: string;
  badge?: string;
  isExploring?: boolean;
}

export interface TechSkill {
  id: string;
  name: string;
  category: SkillCategoryId;
  icon: ReactNode;
  color: string;
}

const skillCategoriesByLang: Record<Language, SkillCategory[]> = {
  es: [
    { id: "languages", title: "Lenguajes" },
    { id: "backend", title: "Backend" },
    { id: "frontend", title: "Frontend" },
    { id: "data", title: "Datos" },
    { id: "cloud-tools", title: "Cloud & Herramientas" },
    { id: "exploring", title: "Explorando", badge: "En ruta", isExploring: true },
  ],
  en: [
    { id: "languages", title: "Languages" },
    { id: "backend", title: "Backend" },
    { id: "frontend", title: "Frontend" },
    { id: "data", title: "Data" },
    { id: "cloud-tools", title: "Cloud & Tools" },
    { id: "exploring", title: "Exploring", badge: "Roadmap", isExploring: true },
  ],
};

export const skillCategories: SkillCategory[] = skillCategoriesByLang.es;

export function getSkillCategories(lang: Language): SkillCategory[] {
  return skillCategoriesByLang[lang];
}

export const mySkills: TechSkill[] = [
  // Lenguajes
  { id: "csharp", name: "C#", category: "languages", icon: <TbBrandCSharp />, color: "#a855f7" },
  { id: "ts", name: "TypeScript", category: "languages", icon: <SiTypescript />, color: "#3178c6" },
  { id: "js", name: "JavaScript", category: "languages", icon: <SiJavascript />, color: "#f7df1e" },
  { id: "python", name: "Python", category: "languages", icon: <SiPython />, color: "#ffd43b" },
  { id: "html", name: "HTML5", category: "languages", icon: <SiHtml5 />, color: "#e34f26" },
  { id: "css", name: "CSS3", category: "languages", icon: <FaCss3Alt />, color: "#264de4" },

  // Backend
  { id: "dotnet", name: ".NET", category: "backend", icon: <SiDotnet />, color: "#7c3aed" },
  { id: "aspnet", name: "ASP.NET", category: "backend", icon: <SiDotnet />, color: "#8b5cf6" },
  { id: "efcore", name: "EF Core", category: "backend", icon: <SiDotnet />, color: "#a78bfa" },
  { id: "fastapi", name: "FastAPI", category: "backend", icon: <SiFastapi />, color: "#009688" },
  { id: "nodejs", name: "Node.js", category: "backend", icon: <SiNodedotjs />, color: "#5fa04e" },
  { id: "express", name: "Express", category: "backend", icon: <SiExpress />, color: "var(--text-main)" },

  // Frontend
  { id: "angular", name: "Angular", category: "frontend", icon: <SiAngular />, color: "#dd0031" },
  { id: "tailwind", name: "Tailwind CSS", category: "frontend", icon: <SiTailwindcss />, color: "#38bdf8" },
  { id: "bootstrap", name: "Bootstrap", category: "frontend", icon: <SiBootstrap />, color: "#7952b3" },

  // Datos
  { id: "postgresql", name: "PostgreSQL", category: "data", icon: <SiPostgresql />, color: "#4169e1" },
  { id: "sqlserver", name: "SQL Server", category: "data", icon: <DiMsqlServer />, color: "#cc2927" },
  { id: "mysql", name: "MySQL", category: "data", icon: <SiMysql />, color: "#4479a1" },
  { id: "mongo", name: "MongoDB", category: "data", icon: <SiMongodb />, color: "#47a248" },
  { id: "supabase", name: "Supabase", category: "data", icon: <SiSupabase />, color: "#3ecf8e" },

  // Cloud & Herramientas
  { id: "azure", name: "Azure", category: "cloud-tools", icon: <TbBrandAzure />, color: "#0078d4" },
  { id: "docker", name: "Docker", category: "cloud-tools", icon: <SiDocker />, color: "#2496ed" },
  { id: "git", name: "Git", category: "cloud-tools", icon: <SiGit />, color: "#f05032" },
  { id: "github", name: "GitHub", category: "cloud-tools", icon: <SiGithub />, color: "var(--text-main)" },
  { id: "postman", name: "Postman", category: "cloud-tools", icon: <SiPostman />, color: "#ff6c37" },
  { id: "linux", name: "Linux", category: "cloud-tools", icon: <SiLinux />, color: "#fcc624" },

  // Explorando
  { id: "go", name: "Go", category: "exploring", icon: <SiGo />, color: "#00add8" },
  { id: "php", name: "PHP", category: "exploring", icon: <SiPhp />, color: "#777bb4" },
  { id: "laravel", name: "Laravel", category: "exploring", icon: <SiLaravel />, color: "#ff2d20" },
  { id: "kotlin", name: "Kotlin", category: "exploring", icon: <SiKotlin />, color: "#7f52ff" },
  { id: "dart", name: "Dart", category: "exploring", icon: <SiDart />, color: "#0175c2" },
];

export interface SoftSkill {
  title: string;
  description: string;
  iconClass: string;
}

const softSkillsByLang: Record<Language, SoftSkill[]> = {
  es: [
    {
      title: "Product Owner en equipo",
      description:
        "En Riwi armo épicas, historias y tareas, y organizo sprints y dailies. Traduzco el trabajo técnico a un backlog que el equipo puede ejecutar.",
      iconClass: "fa-solid fa-list-check",
    },
    {
      title: "Aprender explicando",
      description:
        "Construyo el proyecto y lo explico en pocas líneas. Si no lo puedo enseñar, todavía no lo doy por entendido.",
      iconClass: "fa-solid fa-chalkboard-user",
    },
    {
      title: "Definición de terminado",
      description:
        "Una tarea solo está lista si corre en local, cumple criterios, queda en un commit con README y la puedo explicar.",
      iconClass: "fa-solid fa-circle-check",
    },
    {
      title: "Un proyecto activo",
      description:
        "Un Scrum personal de sprints semanales. Lo que aprendí en Firmeza (Clean Architecture, EF Core, migraciones) ya pasó a Dulcinea y continúa hacia InDivízia.",
      iconClass: "fa-solid fa-layer-group",
    },
  ],
  en: [
    {
      title: "Team Product Owner",
      description:
        "At Riwi I write epics, user stories, and tasks, and run sprints and dailies. I translate technical work into an actionable backlog for the team.",
      iconClass: "fa-solid fa-list-check",
    },
    {
      title: "Learn by explaining",
      description:
        "I build the project and summarize it in a few lines. If I can't teach it, I don't consider it understood yet.",
      iconClass: "fa-solid fa-chalkboard-user",
    },
    {
      title: "Definition of done",
      description:
        "A task is only done if it runs locally, meets acceptance criteria, is committed with a README, and I can explain it.",
      iconClass: "fa-solid fa-circle-check",
    },
    {
      title: "One active project",
      description:
        "A personal weekly Scrum cadence. What I learned in Firmeza (Clean Architecture, EF Core, migrations) already moved into Dulcinea and continues into InDivízia.",
      iconClass: "fa-solid fa-layer-group",
    },
  ],
};

export const softSkills: SoftSkill[] = softSkillsByLang.es;

export function getSoftSkills(lang: Language): SoftSkill[] {
  return softSkillsByLang[lang];
}
