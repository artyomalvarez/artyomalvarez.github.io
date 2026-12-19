import type { Language } from "../i18n/languageContext";

export interface Project {
  id: string;
  title: string;
  description: string;
  /** Captura opcional en public/img/projects/<id>.png */
  image?: string;
  accent?: string;
  previewTag?: string;
  previewLines?: [string, string];
  role: string;
  technologies: string[];
  status?: string;
  featured?: boolean;
  links: {
    github?: string;
    demo?: string;
  };
}

const projectsByLang: Record<Language, Project[]> = {
  es: [
    {
      id: "indivizia",
      title: "InDivízia",
      featured: true,
      accent: "#8b5cf6",
      previewTag: ".NET · Layered Architecture",
      previewLines: [
        "Domain · Application · Api · Tests",
        "38 personas · 17 pagadores · validado",
      ],
      role: "Desarrollo (backend .NET y frontend Vite)",
      status: "Funcional · próximo: persistencia con EF Core",
      description:
        "App para dividir gastos en grupo. Backend en .NET con arquitectura por capas (Domain, Application, Api y Tests) y frontend en Vite. El cálculo está probado con casos como 38 personas donde solo 17 pagaron, y lo validé con un grupo real.",
      technologies: ["C#", ".NET", "Arquitectura en capas", "Tests", "Vite"],
      links: {
        github: "https://github.com/Esthercita-Factory/artyomalvarez-Ind-v-z-",
      },
    },
    {
      id: "file-sentinel",
      title: "File Sentinel API",
      accent: "#10b981",
      previewTag: "FastAPI · DevSecOps",
      previewLines: [
        "POST /api/v1/scan · 200 OK",
        "SHA-256 stream · magic bytes · rate limit",
      ],
      role: "Desarrollo (proyecto personal)",
      status: "Desplegado · DevSecOps",
      description:
        "API REST asíncrona de diagnóstico y seguridad de archivos en FastAPI y PostgreSQL. Calcula SHA-256 en streaming, valida por magic bytes y aplica blocklist, rate limiting y autenticación por API Key. Docker endurecido y pipeline DevSecOps.",
      technologies: ["Python", "FastAPI", "PostgreSQL", "Docker", "AppSec", "DevSecOps"],
      links: {
        github: "https://github.com/artyomalvarez/file-sentinel-api",
        demo: "https://file-sentinel-api.onrender.com/docs",
      },
    },
    {
      id: "atmosalert",
      title: "AtmosAlert",
      accent: "#38bdf8",
      previewTag: "C# · .NET · Team",
      previewLines: [
        "Weather & Alerts · C# / .NET",
        "Ramas · Pull Requests · Code Review",
      ],
      role: "Desarrollo en equipo",
      description:
        "Aplicación del clima con alertas, desarrollada en C#/.NET. Proyecto colaborativo con ramas, pull requests y revisión de código.",
      technologies: ["C#", ".NET", "Git en equipo"],
      links: {
        github: "https://github.com/ivandev23/AtmosAlert",
      },
    },
    {
      id: "firmeza",
      title: "Firmeza",
      accent: "#a855f7",
      previewTag: ".NET 10 · Clean Architecture",
      previewLines: [
        "Materiales & Alquiler de Flota · Web API",
        "PostgreSQL · EF Core · Identity + JWT",
      ],
      role: "Product Owner y desarrollo backend",
      status: "Terminado · Clean Architecture",
      description:
        "Web API en C# y .NET 10 con Clean Architecture para venta de materiales de construcción (stock crítico y recibos PDF) y alquiler de flota. PostgreSQL en Supabase, EF Core, ASP.NET Identity con JWT y cliente SPA en Angular.",
      technologies: ["C#", ".NET 10", "Clean Architecture", "EF Core", "PostgreSQL", "JWT"],
      links: {
        github: "https://github.com/Esthercita-Factory/artyomalvarez-Firmeza.API",
      },
    },
    {
      id: "cooperativa-el-progreso",
      title: "Cooperativa Financiera El Progreso",
      accent: "#f59e0b",
      previewTag: "FinTech · Web API",
      previewLines: [
        "Préstamos · Multimoneda TRM",
        "ASP.NET Core REST API · SQL · LINQ",
      ],
      role: "Desarrollo",
      description:
        "Sistema de gestión financiera en C# y .NET, con consola y Web API REST. Cubre préstamos, clientes, transacciones multimoneda con TRM, consultas LINQ y persistencia en SQL.",
      technologies: ["C#", ".NET", "ASP.NET Core", "SQL", "LINQ", "REST API"],
      links: {
        github:
          "https://github.com/artyomalvarez/-Sistema-de-Gestion-Para-La-Cooperativa-Financiera-El-Progreso-",
      },
    },
    {
      id: "veterinary-clinic",
      title: "Veterinary Clinic System",
      accent: "#06b6d4",
      previewTag: "C# · .NET · Tests",
      previewLines: [
        "Citas · Historiales · Async/Await",
        "POO · LINQ · Unit Testing",
      ],
      role: "Desarrollo",
      description:
        "Gestión de clínica veterinaria con POO, citas, historiales, async/await, LINQ y pruebas. Repositorio en Esthercita-Factory.",
      technologies: ["C#", ".NET", "Async/Await", "LINQ", "Unit Testing", "POO"],
      links: {
        github:
          "https://github.com/Esthercita-Factory/artyomalvarez-VeterinaryClinicSystem",
      },
    },
    {
      id: "altea",
      title: "ALTEA",
      accent: "#ec4899",
      previewTag: "Fullstack · Riwi",
      previewLines: [
        "SPA · Node/Express · PostgreSQL",
        "Auth JWT · Vercel & Render",
      ],
      role: "Desarrollo · Riwi",
      description:
        "SPA con Node/Express, PostgreSQL y JWT. Proyecto de Riwi, desplegada en Vercel/Render.",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT", "SPA"],
      links: {
        github: "https://github.com/Altea-project/Proyecto-Integrador-RIWI",
        demo: "https://proyecto-integrador-riwi.vercel.app/",
      },
    },
  ],
  en: [
    {
      id: "indivizia",
      title: "InDivízia",
      featured: true,
      accent: "#8b5cf6",
      previewTag: ".NET · Layered Architecture",
      previewLines: [
        "Domain · Application · Api · Tests",
        "38 people · 17 payers · validated",
      ],
      role: "Developer (.NET backend & Vite frontend)",
      status: "Working · next: EF Core persistence",
      description:
        "Group expense-splitting app. .NET backend with layered architecture (Domain, Application, Api, and Tests) and a Vite frontend. The calculation logic is tested against cases like 38 people where only 17 paid, and validated with a real group.",
      technologies: ["C#", ".NET", "Layered Architecture", "Tests", "Vite"],
      links: {
        github: "https://github.com/Esthercita-Factory/artyomalvarez-Ind-v-z-",
      },
    },
    {
      id: "file-sentinel",
      title: "File Sentinel API",
      accent: "#10b981",
      previewTag: "FastAPI · DevSecOps",
      previewLines: [
        "POST /api/v1/scan · 200 OK",
        "SHA-256 stream · magic bytes · rate limit",
      ],
      role: "Developer (personal project)",
      status: "Deployed · DevSecOps",
      description:
        "Async REST API for file diagnostics and security built with FastAPI and PostgreSQL. Computes streaming SHA-256 hashes, validates via magic bytes, and enforces a blocklist, rate limiting, and API Key auth. Hardened Docker and DevSecOps pipeline.",
      technologies: ["Python", "FastAPI", "PostgreSQL", "Docker", "AppSec", "DevSecOps"],
      links: {
        github: "https://github.com/artyomalvarez/file-sentinel-api",
        demo: "https://file-sentinel-api.onrender.com/docs",
      },
    },
    {
      id: "atmosalert",
      title: "AtmosAlert",
      accent: "#38bdf8",
      previewTag: "C# · .NET · Team",
      previewLines: [
        "Weather & Alerts · C# / .NET",
        "Branches · Pull Requests · Code Review",
      ],
      role: "Team developer",
      description:
        "Weather app with alerts built in C#/.NET. Collaborative project using branches, pull requests, and code reviews.",
      technologies: ["C#", ".NET", "Team Git"],
      links: {
        github: "https://github.com/ivandev23/AtmosAlert",
      },
    },
    {
      id: "firmeza",
      title: "Firmeza",
      accent: "#a855f7",
      previewTag: ".NET 10 · Clean Architecture",
      previewLines: [
        "Materials & Fleet Rental · Web API",
        "PostgreSQL · EF Core · Identity + JWT",
      ],
      role: "Product Owner & backend developer",
      status: "Completed · Clean Architecture",
      description:
        "C# and .NET 10 Web API built with Clean Architecture for construction material sales (low-stock alerts and PDF receipts) and fleet rental. PostgreSQL on Supabase, EF Core, ASP.NET Identity with JWT, consumed by an Angular SPA.",
      technologies: ["C#", ".NET 10", "Clean Architecture", "EF Core", "PostgreSQL", "JWT"],
      links: {
        github: "https://github.com/Esthercita-Factory/artyomalvarez-Firmeza.API",
      },
    },
    {
      id: "cooperativa-el-progreso",
      title: "Cooperativa Financiera El Progreso",
      accent: "#f59e0b",
      previewTag: "FinTech · Web API",
      previewLines: [
        "Loans · Multi-currency FX",
        "ASP.NET Core REST API · SQL · LINQ",
      ],
      role: "Developer",
      description:
        "Financial management system in C# and .NET, with console app and REST Web API. Covers loans, clients, multi-currency transactions, LINQ queries, and SQL persistence.",
      technologies: ["C#", ".NET", "ASP.NET Core", "SQL", "LINQ", "REST API"],
      links: {
        github:
          "https://github.com/artyomalvarez/-Sistema-de-Gestion-Para-La-Cooperativa-Financiera-El-Progreso-",
      },
    },
    {
      id: "veterinary-clinic",
      title: "Veterinary Clinic System",
      accent: "#06b6d4",
      previewTag: "C# · .NET · Tests",
      previewLines: [
        "Appointments · Records · Async/Await",
        "OOP · LINQ · Unit Testing",
      ],
      role: "Developer",
      description:
        "Veterinary clinic management system using OOP, appointments, medical records, async/await, LINQ, and unit tests. Hosted under Esthercita-Factory.",
      technologies: ["C#", ".NET", "Async/Await", "LINQ", "Unit Testing", "OOP"],
      links: {
        github:
          "https://github.com/Esthercita-Factory/artyomalvarez-VeterinaryClinicSystem",
      },
    },
    {
      id: "altea",
      title: "ALTEA",
      accent: "#ec4899",
      previewTag: "Fullstack · Riwi",
      previewLines: [
        "SPA · Node/Express · PostgreSQL",
        "JWT Auth · Vercel & Render",
      ],
      role: "Developer · Riwi",
      description:
        "SPA with Node/Express, PostgreSQL, and JWT. Riwi integrative project deployed on Vercel/Render.",
      technologies: ["Node.js", "Express", "PostgreSQL", "JWT", "SPA"],
      links: {
        github: "https://github.com/Altea-project/Proyecto-Integrador-RIWI",
        demo: "https://proyecto-integrador-riwi.vercel.app/",
      },
    },
  ],
};

export const projects: Project[] = projectsByLang.es;

export function getProjects(lang: Language): Project[] {
  return projectsByLang[lang];
}
