export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export type Text = Record<Locale, string>;

export const site = {
  name: "Juan José Gómez",
  email: "jgomezr5023@gmail.com",
  github: "https://github.com/juanjosegomezreyes",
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
    certifications: "Certificates",
    introTitle: "I build backend systems and AI integrations that hold up in production.",
    introBody:
      "Multimedia Engineer from Palmira, Colombia. I design APIs, data models and automations for real clients, and I care about the security and the details that keep them running. Open to junior roles in backend, Node.js and applied AI.",
    scrollCue: "See the projects",
    scrollHint: "Or keep scrolling, there are five",
    verify: "Verify",
    certsTitle: "Certificates",
    certsIntro: "Courses and exams I have completed. Each one links to its official verification page.",
    issued: "Issued",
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
    certifications: "Certificados",
    introTitle: "Construyo sistemas backend e integraciones con IA listas para producción.",
    introBody:
      "Ingeniero Multimedia de Palmira, Colombia. Diseño APIs, modelos de datos y automatizaciones para clientes reales, y me importan la seguridad y los detalles que los mantienen funcionando. Abierto a cargos junior en backend, Node.js e IA aplicada.",
    scrollCue: "Ver los proyectos",
    scrollHint: "O sigue bajando, son cinco",
    verify: "Verificar",
    certsTitle: "Certificados",
    certsIntro: "Cursos y exámenes que he completado. Cada uno enlaza a su página oficial de verificación.",
    issued: "Expedido",
  },
} satisfies Record<Locale, Record<string, string>>;

export type Dict = (typeof dict)["en"];
