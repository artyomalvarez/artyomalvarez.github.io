import type { Language } from "../i18n/languageContext";

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  description: string;
  highlights: string[];
  badgeText?: string;
  badgeVariant?: "yellow" | "blue" | "green" | "purple" | "orange";
  featured?: boolean;
}

const educationByLang: Record<Language, EducationItem[]> = {
  es: [
    {
      id: "riwi-dev",
      degree: "Ruta de Desarrollo de Software (C# & Node.js)",
      institution: "Riwi",
      period: "2026",
      description:
        "Formación intensiva en C# y ASP.NET. Lidero un proyecto de equipo como Product Owner: épicas, historias, sprints y dailies. Stack actual: Razor Pages, EF Core, Fluent API y DbContext. Siguiente: migraciones, APIs con JWT, Identity, Blazor y xUnit.",
      highlights: ["C# & .NET", "ASP.NET", "EF Core", "Product Owner", "Scrum"],
      badgeText: "En curso",
      badgeVariant: "blue",
      featured: true,
    },
    {
      id: "centro-inca-cocina",
      degree: "Técnico en Cocina & Gastronomía",
      institution: "Centro Inca",
      period: "2025 - Presente",
      description:
        "Formación culinaria: estandarización, higiene (BPM) y trabajo bajo presión.",
      highlights: ["Estandarización", "Trabajo bajo presión"],
      badgeText: "Técnico",
      badgeVariant: "yellow",
    },
  ],
  en: [
    {
      id: "riwi-dev",
      degree: "Software Development Track (C# & Node.js)",
      institution: "Riwi",
      period: "2026",
      description:
        "Intensive training in C# and ASP.NET. I lead a team project as Product Owner: epics, stories, sprints, and dailies. Current stack: Razor Pages, EF Core, Fluent API, and DbContext. Next: migrations, JWT APIs, Identity, Blazor, and xUnit.",
      highlights: ["C# & .NET", "ASP.NET", "EF Core", "Product Owner", "Scrum"],
      badgeText: "In progress",
      badgeVariant: "blue",
      featured: true,
    },
    {
      id: "centro-inca-cocina",
      degree: "Culinary Arts & Gastronomy Technician",
      institution: "Centro Inca",
      period: "2025 - Present",
      description:
        "Culinary training: standardization, food safety (GMP), and working under pressure.",
      highlights: ["Standardization", "Working under pressure"],
      badgeText: "Technical degree",
      badgeVariant: "yellow",
    },
  ],
};

export const educationList: EducationItem[] = educationByLang.es;

export function getEducationList(lang: Language): EducationItem[] {
  return educationByLang[lang];
}
