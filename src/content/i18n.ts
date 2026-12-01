export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Text = Record<Locale, string>;

export const site = {
  name: "Juan José Gómez",
  email: "jgomezr5023@gmail.com",
  github: "https://github.com/connexai",
  linkedin: "https://www.linkedin.com/in/juan-jos%C3%A9-g%C3%B3mez-reyes/",
  url: "https://juanjosegomez.vercel.app",
  cv: {
    en: "/cv/JuanJoseGomez-CV-EN.pdf",
    es: "/cv/JuanJoseGomez-CV-ES.pdf",
  } satisfies Text,
};

export const dict = {
  en: {
    role: "Backend and AI Developer",
    about: "About",
    contact: "Contact",
    projects: "Projects",
    cv: "CV",
    footerLeft: "Backend and AI systems",
    footerRight: "Made in Palmira, Colombia",
    metaDescription:
      "Juan José Gómez, backend and AI developer from Colombia. APIs, data models and AI integrations for real products.",
    copyEmail: "Copy email",
    copied: "Copied",
    close: "Close",
    allProjects: "All projects",
    role_label: "Role",
    year_label: "Year",
    stack_label: "Stack",
    links_label: "Links",
    problem_label: "The problem",
    built_label: "What I built",
    result_label: "Result",
    decisions: "Decisions that mattered",
    next: "Next project",
    viewProject: "View project",
    skip: "Skip to content",
    language: "Language",
  },
  es: {
    role: "Desarrollador Backend e IA",
    about: "Sobre mí",
    contact: "Contacto",
    projects: "Proyectos",
    cv: "CV",
    footerLeft: "Sistemas backend e IA",
    footerRight: "Hecho en Palmira, Colombia",
    metaDescription:
      "Juan José Gómez, desarrollador backend e IA en Colombia. APIs, modelos de datos e integraciones de IA para productos reales.",
    copyEmail: "Copiar correo",
    copied: "Copiado",
    close: "Cerrar",
    allProjects: "Todos los proyectos",
    role_label: "Rol",
    year_label: "Año",
    stack_label: "Stack",
    links_label: "Enlaces",
    problem_label: "El problema",
    built_label: "Lo que construí",
    result_label: "Resultado",
    decisions: "Decisiones que importaron",
    next: "Siguiente proyecto",
    viewProject: "Ver proyecto",
    skip: "Ir al contenido",
    language: "Idioma",
  },
} satisfies Record<Locale, Record<string, string>>;

export type Dict = (typeof dict)["en"];
