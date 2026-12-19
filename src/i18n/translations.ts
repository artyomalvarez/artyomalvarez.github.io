import type { Language } from "./languageContext";

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
    skipLink: string;
  };
  nav: {
    ariaLabel: string;
    close: string;
    openMenu: string;
    closeMenu: string;
    contact: string;
    links: {
      inicio: string;
      about: string;
      projects: string;
      skills: string;
      experience: string;
      contact: string;
    };
  };
  theme: {
    toLight: string;
    toDark: string;
  };
  languageButton: {
    ariaToEn: string;
    ariaToEs: string;
  };
  hero: {
    badge: string;
    lead: string;
    bioBeforeStack: string;
    bioStack: string;
    bioMid: string;
    bioAppSec: string;
    bioAfter: string;
    downloadCv: string;
    contactMe: string;
    availability: string;
    portraitAlt: string;
    statusAvailable: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    highlightsAria: string;
    highlights: Array<{ value: string; label: string }>;
    nextTitle: string;
    nextBody: string;
    profileCard: {
      ariaLabel: string;
      kicker: string;
      role: string;
      facts: Array<{ label: string; value: string }>;
    };
  };
  projects: {
    kicker: string;
    title: string;
    currentProject: {
      kicker: string;
      liveBadge: string;
      repoLabel: string;
      subtitle: string;
      done: string[];
      inProgressLabel: string;
      inProgressText: string;
      nextLabel: string;
      nextText: string;
    };
    upcoming: string;
    card: {
      featured: string;
      publicCode: string;
      viewProject: string;
      viewCode: string;
      roleLabel: string;
      code: string;
      demo: string;
      inDevelopment: string;
      privateRepoTitle: string;
      privateRepoAria: string;
      screenshotAlt: (title: string) => string;
      githubAria: (title: string) => string;
      demoAria: (title: string) => string;
      stackAria: (title: string) => string;
    };
  };
  skills: {
    kicker: string;
    title: string;
    intro: string;
    howIWork: string;
  };
  experience: {
    kicker: string;
    title: string;
  };
  education: {
    kicker: string;
    title: string;
  };
  contact: {
    kicker: string;
    title: string;
    bodyBefore: string;
    bodyStrong: string;
    bodyAfter: string;
    emailBtn: string;
    meta: {
      emailLabel: string;
      locationLabel: string;
      locationValue: string;
      languagesLabel: string;
      languagesValue: string;
      focusLabel: string;
      focusValue: string;
    };
    linkedinAria: string;
    githubAria: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  es: {
    meta: {
      title: "Juan José Alvarez | Backend junior C# · .NET · AppSec",
      description:
        "Portafolio de Juan José Alvarez Manjarrez — desarrollador backend junior en C#, .NET y AppSec. Product Owner en Riwi. Barranquilla, Colombia.",
      skipLink: "Saltar al contenido",
    },
    nav: {
      ariaLabel: "Principal",
      close: "Cerrar",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      contact: "Contáctame",
      links: {
        inicio: "Inicio",
        about: "Sobre mí",
        projects: "Proyectos",
        skills: "Habilidades",
        experience: "Experiencia",
        contact: "Contacto",
      },
    },
    theme: {
      toLight: "Activar modo claro",
      toDark: "Activar modo oscuro",
    },
    languageButton: {
      ariaToEn: "Cambiar a inglés",
      ariaToEs: "Switch to Spanish",
    },
    hero: {
      badge: "Backend junior · C# / .NET · AppSec",
      lead: "Aprendo construyendo soluciones a problemas reales.",
      bioBeforeStack: "De Barranquilla. Me formo en ",
      bioStack: "C#, .NET y ASP.NET",
      bioMid: " en Riwi, con enfoque en ",
      bioAppSec: "seguridad de aplicaciones (AppSec) y DevSecOps",
      bioAfter: ". Busco prácticas o un primer rol junior, en la ciudad o remoto.",
      downloadCv: "Descargar CV",
      contactMe: "Contáctame",
      availability: "Disponible para junior / prácticas",
      portraitAlt:
        "Retrato profesional de Juan José Alvarez Manjarrez, desarrollador de software en Barranquilla",
      statusAvailable: "Disponible",
    },
    about: {
      kicker: "Sobre mí",
      title: "Aprendo construyendo soluciones a problemas reales",
      paragraphs: [
        "Soy desarrollador backend junior en C# y .NET, de Barranquilla. Me estoy formando en ASP.NET en Riwi y, dentro de esa formación, fui Product Owner de Firmeza, una Web API en .NET 10 con Clean Architecture: definí épicas e historias de usuario y organicé sprints y dailies.",
        "Antes de programar trabajé seis meses en la operación de una panadería (Gelthy): inventario, control de merma y despacho de pedidos. De ahí nació Dulcinea, mi proyecto más reciente: gestión de recetas, inventario, horneadas, cierre de caja y facturación para repostería artesanal en .NET 10 y React.",
        "Mi proyecto más completo en .NET es InDivízia, una app para dividir gastos en grupo con backend por capas. El cálculo está probado con casos como 38 personas donde solo 17 pagaron, y lo validé con un grupo real.",
        "También me enfoco en seguridad de aplicaciones (AppSec) y DevSecOps. Con File Sentinel API construí una API en FastAPI, PostgreSQL y Docker endurecido que calcula SHA-256 en streaming, valida archivos por magic bytes y aplica blocklist, rate limiting y autenticación por API Key.",
        "Busco prácticas o un primer rol junior en C#/.NET, en Barranquilla o remoto. Estoy mejorando mi inglés (hoy A2).",
        "Dato curioso: también estudio cocina en Centro Inca.",
      ],
      highlightsAria: "Resumen profesional",
      highlights: [
        { value: "C# · .NET · Python · Docker", label: "Stack principal" },
        { value: "AppSec & DevSecOps (File Sentinel API)", label: "Seguridad aplicada en APIs" },
        { value: "PO en Firmeza (.NET 10 · Riwi)", label: "Clean Architecture · terminado" },
        { value: "6 meses en operación real (Gelthy)", label: "Inventario, merma y despacho" },
      ],
      nextTitle: "Lo que viene",
      nextBody:
        "Consolidarme en backend C#/.NET con foco en AppSec/DevSecOps y mejorar mi inglés técnico.",
      profileCard: {
        ariaLabel: "Perfil profesional",
        kicker: "Perfil profesional",
        role: "Backend junior · C# / .NET · AppSec",
        facts: [
          { label: "Enfoque", value: "Backend C# / .NET · AppSec" },
          { label: "Ahora", value: "Dulcinea & InDivízia · .NET" },
          { label: "Disponibilidad", value: "Junior / prácticas" },
          { label: "Ubicación", value: "Barranquilla, CO" },
        ],
      },
    },
    projects: {
      kicker: "Proyectos",
      title: "Proyectos",
      currentProject: {
        kicker: "Hecho reciente",
        liveBadge: "Reciente · .NET 10 + React",
        repoLabel: "Ver repo",
        subtitle:
          "Gestión, costeo, inventario, cierre de caja y facturación para repostería artesanal",
        done: [
          "Backend .NET 10 Web API con Arquitectura Hexagonal, EF Core, PostgreSQL e Identity (cookies HttpOnly)",
          "Frontend React 19 + TypeScript + Tailwind v4 con adaptador dual (modo demo local / API real)",
          "Modo Fácil para obrador (≤ 3 toques, voz y PIN de dueña), cierre de caja y relojes de horno",
          "Tests unitarios con Vitest, CI en GitHub Actions y blueprint de despliegue Render + Supabase",
        ],
        inProgressLabel: "Destacado técnico",
        inProgressText:
          "Puertos y adaptadores en frontend y backend para cambiar entre datos locales y API real",
        nextLabel: "Próximo",
        nextText:
          "Despliegue continuo en Render + Supabase y storefront conectada por catálogo JSON",
      },
      upcoming:
        "En evolución: persistencia con EF Core en InDivízia y mejoras de despliegue en Dulcinea",
      card: {
        featured: "Destacado",
        publicCode: "Código público",
        viewProject: "Ver Proyecto",
        viewCode: "Ver Código",
        roleLabel: "Rol:",
        code: "Código",
        demo: "Demo",
        inDevelopment: "En desarrollo · Riwi",
        privateRepoTitle: "Repositorio privado / en curso",
        privateRepoAria: "Repositorio privado o en curso",
        screenshotAlt: (title) => `Captura de ${title}`,
        githubAria: (title) => `Código de ${title} en GitHub`,
        demoAria: (title) => `Demo de ${title}`,
        stackAria: (title) => `Stack de ${title}`,
      },
    },
    skills: {
      kicker: "Habilidades",
      title: "Stack técnico",
      intro:
        "Organizado por área, alineado con mis proyectos y mi perfil de GitHub. Base principal en C#, .NET, ASP.NET y EF Core, junto a Python/FastAPI y Docker.",
      howIWork: "Cómo trabajo",
    },
    experience: {
      kicker: "Trayectoria",
      title: "Experiencia operativa",
    },
    education: {
      kicker: "Formación",
      title: "Ruta técnica y fundamentos",
    },
    contact: {
      kicker: "Contacto",
      title: "¿Buscas un junior de backend?",
      bodyBefore: "Estoy abierto a ",
      bodyStrong: "prácticas o un rol junior",
      bodyAfter:
        " en C# y .NET, en Barranquilla o remoto. Fui Product Owner de Firmeza en Riwi y hoy evoluciono Dulcinea e InDivízia en .NET. Escríbeme o hablemos por LinkedIn.",
      emailBtn: "Escríbeme",
      meta: {
        emailLabel: "Email:",
        locationLabel: "Ubicación:",
        locationValue: "Barranquilla, Atlántico, Colombia",
        languagesLabel: "Idiomas:",
        languagesValue: "Español (nativo) · Inglés (A2)",
        focusLabel: "Enfoque:",
        focusValue: "Backend C# / .NET · ASP.NET · AppSec",
      },
      linkedinAria: "Perfil de LinkedIn de Juan José Alvarez",
      githubAria: "GitHub de artyomalvarez",
    },
  },
  en: {
    meta: {
      title: "Juan José Alvarez | Junior Backend C# · .NET · AppSec",
      description:
        "Portfolio of Juan José Alvarez Manjarrez — junior backend developer in C#, .NET and AppSec. Product Owner at Riwi. Barranquilla, Colombia.",
      skipLink: "Skip to content",
    },
    nav: {
      ariaLabel: "Primary",
      close: "Close",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      contact: "Contact me",
      links: {
        inicio: "Home",
        about: "About",
        projects: "Projects",
        skills: "Skills",
        experience: "Experience",
        contact: "Contact",
      },
    },
    theme: {
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
    },
    languageButton: {
      ariaToEn: "Switch to English",
      ariaToEs: "Cambiar a español",
    },
    hero: {
      badge: "Junior Backend · C# / .NET · AppSec",
      lead: "I learn by building solutions to real-world problems.",
      bioBeforeStack: "From Barranquilla. Training in ",
      bioStack: "C#, .NET and ASP.NET",
      bioMid: " at Riwi, with a focus on ",
      bioAppSec: "application security (AppSec) and DevSecOps",
      bioAfter: ". Looking for an internship or a first junior role, on-site or remote.",
      downloadCv: "Download CV",
      contactMe: "Contact me",
      availability: "Available for junior / internship",
      portraitAlt:
        "Professional portrait of Juan José Alvarez Manjarrez, software developer in Barranquilla",
      statusAvailable: "Available",
    },
    about: {
      kicker: "About",
      title: "I learn by building solutions to real-world problems",
      paragraphs: [
        "I'm a junior backend developer working with C# and .NET, based in Barranquilla. I'm currently training in ASP.NET at Riwi, where I served as Product Owner for Firmeza, a .NET 10 Web API built with Clean Architecture: defining epics and user stories, and running sprints and dailies.",
        "Before coding, I spent six months running operations at a bakery (Gelthy): inventory, waste tracking, and order dispatch. That experience led to Dulcinea, my most recent project: recipe costing, inventory, baking logs, cash closing, and invoicing for artisan bakeries built with .NET 10 and React.",
        "My most complete .NET project is InDivízia, a group expense-splitting app with a layered backend. The calculation logic is tested against scenarios like 38 people where only 17 paid, and I validated it with a real group.",
        "I also focus on application security (AppSec) and DevSecOps. With File Sentinel API I built an async API using FastAPI, PostgreSQL, and hardened Docker that computes streaming SHA-256 hashes, validates files via magic bytes, and enforces a blocklist, rate limiting, and API Key authentication.",
        "I'm looking for an internship or a first junior role in C#/.NET, in Barranquilla or remote. I'm actively improving my English (currently A2).",
        "Fun fact: I'm also studying culinary arts at Centro Inca.",
      ],
      highlightsAria: "Professional summary",
      highlights: [
        { value: "C# · .NET · Python · Docker", label: "Core stack" },
        { value: "AppSec & DevSecOps (File Sentinel API)", label: "Applied API security" },
        { value: "PO on Firmeza (.NET 10 · Riwi)", label: "Clean Architecture · completed" },
        { value: "6 months in real operations (Gelthy)", label: "Inventory, waste & dispatch" },
      ],
      nextTitle: "What's next",
      nextBody:
        "Strengthen my C#/.NET backend skills with an AppSec/DevSecOps focus and improve my technical English.",
      profileCard: {
        ariaLabel: "Professional profile",
        kicker: "Professional profile",
        role: "Junior Backend · C# / .NET · AppSec",
        facts: [
          { label: "Focus", value: "Backend C# / .NET · AppSec" },
          { label: "Now", value: "Dulcinea & InDivízia · .NET" },
          { label: "Availability", value: "Junior / internship" },
          { label: "Location", value: "Barranquilla, CO" },
        ],
      },
    },
    projects: {
      kicker: "Projects",
      title: "Projects",
      currentProject: {
        kicker: "Recent milestone",
        liveBadge: "Recent · .NET 10 + React",
        repoLabel: "View repo",
        subtitle:
          "Recipe costing, baking logs, inventory, cash closing, and invoicing for artisan bakeries",
        done: [
          ".NET 10 Web API backend with Hexagonal Architecture, EF Core, PostgreSQL, and Identity (HttpOnly cookies)",
          "React 19 + TypeScript + Tailwind v4 frontend with dual adapter (local demo mode / live API)",
          "Easy Mode for kitchen ops (≤ 3 taps, voice feedback, owner PIN), daily cash close, and oven timers",
          "Vitest unit tests, GitHub Actions CI, and Render + Supabase deployment blueprint",
        ],
        inProgressLabel: "Technical highlight",
        inProgressText:
          "Ports & adapters across frontend and backend to switch seamlessly between local and HTTP API",
        nextLabel: "Up next",
        nextText:
          "Continuous deployment on Render + Supabase and JSON-powered storefront catalog",
      },
      upcoming:
        "Evolving next: EF Core persistence in InDivízia and deployment refinements in Dulcinea",
      card: {
        featured: "Featured",
        publicCode: "Public code",
        viewProject: "View Project",
        viewCode: "View Code",
        roleLabel: "Role:",
        code: "Code",
        demo: "Demo",
        inDevelopment: "In development · Riwi",
        privateRepoTitle: "Private repo / in progress",
        privateRepoAria: "Private repository or in progress",
        screenshotAlt: (title) => `Screenshot of ${title}`,
        githubAria: (title) => `${title} source code on GitHub`,
        demoAria: (title) => `Live demo of ${title}`,
        stackAria: (title) => `${title} tech stack`,
      },
    },
    skills: {
      kicker: "Skills",
      title: "Tech stack",
      intro:
        "Organized by area and aligned with my projects and GitHub profile. Core foundation in C#, .NET, ASP.NET, and EF Core, alongside Python/FastAPI and Docker.",
      howIWork: "How I work",
    },
    experience: {
      kicker: "Background",
      title: "Operational experience",
    },
    education: {
      kicker: "Education",
      title: "Technical path & foundations",
    },
    contact: {
      kicker: "Contact",
      title: "Looking for a junior backend dev?",
      bodyBefore: "I'm open to ",
      bodyStrong: "internships or a junior role",
      bodyAfter:
        " in C# and .NET, in Barranquilla or remote. I served as Product Owner of Firmeza at Riwi and now evolve Dulcinea and InDivízia in .NET. Reach out via email or LinkedIn.",
      emailBtn: "Email me",
      meta: {
        emailLabel: "Email:",
        locationLabel: "Location:",
        locationValue: "Barranquilla, Atlántico, Colombia",
        languagesLabel: "Languages:",
        languagesValue: "Spanish (native) · English (A2)",
        focusLabel: "Focus:",
        focusValue: "Backend C# / .NET · ASP.NET · AppSec",
      },
      linkedinAria: "Juan José Alvarez LinkedIn profile",
      githubAria: "artyomalvarez on GitHub",
    },
  },
};
