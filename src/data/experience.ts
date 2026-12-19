import type { Language } from "../i18n/languageContext";

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  technologies: string[];
  badgeText?: string;
  badgeVariant?: "yellow" | "blue" | "green" | "purple" | "orange";
}

const experiencesByLang: Record<Language, ExperienceItem[]> = {
  es: [
    {
      id: "gelthy-assistant",
      role: "Administrative & Operational Assistant",
      company: "Gelthy (Panadería artesanal)",
      period: "Ago 2025 - Ene 2026",
      description:
        "Control de la operación de punta a punta: gestión y conciliación de inventario diario, registro y trazabilidad de merma para reducción de pérdidas de producción, despacho de pedidos y estandarización de flujos con Excel.",
      technologies: [
        "Control de Inventario",
        "Trazabilidad de Merma",
        "Excel Operativo",
        "Gestión de Procesos",
      ],
      badgeText: "Operaciones",
      badgeVariant: "orange",
    },
  ],
  en: [
    {
      id: "gelthy-assistant",
      role: "Administrative & Operational Assistant",
      company: "Gelthy (Artisan bakery)",
      period: "Aug 2025 - Jan 2026",
      description:
        "End-to-end operations control: daily inventory management and reconciliation, waste tracking to reduce production losses, order dispatch, and workflow standardization using Excel.",
      technologies: [
        "Inventory Control",
        "Waste Tracking",
        "Operational Excel",
        "Process Management",
      ],
      badgeText: "Operations",
      badgeVariant: "orange",
    },
  ],
};

export const experiences: ExperienceItem[] = experiencesByLang.es;

export function getExperiences(lang: Language): ExperienceItem[] {
  return experiencesByLang[lang];
}
