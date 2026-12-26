import type { Text } from "./i18n";

export const about = {
  title: { en: "About", es: "Sobre mí" } as Text,
  intro: {
    en: "I'm Juan José, a Multimedia Engineer from Palmira, Colombia. I build backend systems and AI integrations: APIs, data models, automations and the security that holds them together.",
    es: "Soy Juan José, Ingeniero Multimedia de Palmira, Colombia. Construyo sistemas backend e integraciones con IA: APIs, modelos de datos, automatizaciones y la seguridad que los mantiene en pie.",
  } as Text,
  body: [
    {
      en: "I like to start from the problem. ConnexFL came from watching a lawyer review public tenders by hand. Aula Coodetrans started from a simple fact: the drivers only had a phone. The technical decisions come after that.",
      es: "Me gusta empezar por el problema. ConnexFL salió de ver a una abogada revisar licitaciones a mano. Aula Coodetrans empezó por algo simple: los conductores solo tenían el celular. Las decisiones técnicas vienen después.",
    },
    {
      en: "I work with tools like the Claude API and Claude Code to move faster and to build AI features into products, and I review and test what goes to production. On the side I keep writing code by hand to make my fundamentals stronger.",
      es: "Trabajo con herramientas como la API de Claude y Claude Code para avanzar más rápido y para llevar funciones de IA a los productos, y reviso y pruebo lo que sale a producción. En paralelo sigo escribiendo código a mano para afianzar mis bases.",
    },
    {
      en: "I'm also working toward the Google Data Analytics Professional Certificate. It builds on what I already use every day: SQL with PostgreSQL and MySQL, and Python to automate documents and data.",
      es: "También estoy haciendo el Google Data Analytics Professional Certificate. Se apoya en lo que ya uso a diario: SQL con PostgreSQL y MySQL, y Python para automatizar documentos y datos.",
    },
    {
      en: "I'm looking for junior roles in backend, Node.js or applied AI. Remote, hybrid, or on site in Cali.",
      es: "Busco cargos junior en backend, Node.js o IA aplicada. Remoto, híbrido o presencial en Cali.",
    },
  ] as Text[],
  experienceTitle: { en: "Experience", es: "Experiencia" } as Text,
  experience: [
    {
      org: "MAGIK Producciones",
      role: { en: "Web developer intern", es: "Practicante de desarrollo web" },
      when: { en: "Feb to Sep 2026", es: "feb. a sept. 2026" },
      text: {
        en: "Document management system in production for an audiovisual company. Fixed an authorization flaw that affected 30 API routes. 344 automated tests.",
        es: "Sistema de gestión documental en producción para una empresa audiovisual. Corregí una falla de autorización que afectaba 30 rutas de la API. 344 pruebas automáticas.",
      },
    },
    {
      org: "COODETRANS Palmira",
      role: { en: "Freelance web developer", es: "Desarrollador web freelance" },
      when: { en: "Aug to Sep 2026", es: "ago. a sept. 2026" },
      text: {
        en: "E-learning platform for about 160 bus drivers, with panels by role, Row Level Security and PDF certificates.",
        es: "Plataforma de e-learning para unos 160 conductores, con paneles por rol, Row Level Security y certificados en PDF.",
      },
    },
    {
      org: "Secretaría de Salud Distrital de Cali",
      role: { en: "Logistics platform, built at MAGIK", es: "Plataforma logística, hecha en MAGIK" },
      when: { en: "2026", es: "2026" },
      text: {
        en: "Digital attendance, reports, receipts and fingerprint check in for large public health events. JWT, MVC and documented REST endpoints.",
        es: "Asistencia digital, reportes, recibos y registro con huella para eventos masivos de salud pública. JWT, MVC y endpoints REST documentados.",
      },
    },
    {
      org: "ConnexFL",
      role: { en: "Founder", es: "Fundador" },
      when: { en: "2026", es: "2026" },
      text: {
        en: "AI platform for eligibility analysis in Colombian public procurement.",
        es: "Plataforma de IA para análisis de habilitación en contratación pública en Colombia.",
      },
    },
  ],
  educationTitle: { en: "Education", es: "Educación" } as Text,
  education: {
    org: "Universidad Autónoma de Occidente",
    role: { en: "Multimedia Engineering", es: "Ingeniería Multimedia" } as Text,
    when: { en: "2021 to 2026", es: "2021 a 2026" } as Text,
  },
  certTitle: { en: "Certifications", es: "Certificaciones" } as Text,
  certs: [
    { name: "Prepare Data for Exploration (Google Data Analytics, in progress)", by: "Google", year: "2026" },
    { name: "Ask Questions to Make Data-Driven Decisions (Google Data Analytics, in progress)", by: "Google", year: "2026" },
    { name: "Power BI for Beginners: Interactive Dashboard Fundamentals", by: "Coursera", year: "2026" },
    { name: "Foundations: Data, Data, Everywhere (Google Data Analytics, in progress)", by: "Google", year: "2026" },
    { name: "Salesforce Foundations and Developer Fundamentals", by: "Packt", year: "2026" },
    { name: "Programming for Everybody (Getting Started with Python)", by: "University of Michigan", year: "2026" },
    { name: "Foundations of Coding: Back-End", by: "Microsoft", year: "2025" },
    { name: "EF SET English Certificate 73/100 (C2 Proficient)", by: "EF SET", year: "2025" },
  ],
  skillsTitle: { en: "Tools I use", es: "Herramientas que uso" } as Text,
  skills: [
    { group: { en: "Backend", es: "Backend" }, items: "Node.js, Express, Hono, REST APIs, JWT, Zod, TypeScript" },
    { group: { en: "Data", es: "Datos" }, items: "SQL, PostgreSQL, MySQL, Supabase, Firestore, Drizzle, Python, Power BI, Excel" },
    { group: { en: "AI", es: "IA" }, items: "Claude API, OpenAI, Gemini, n8n, prompt design" },
    { group: { en: "Delivery", es: "Entrega" }, items: "Git, GitHub, Docker, Vercel, Scrum" },
  ] as { group: Text; items: string }[],
  languagesTitle: { en: "Languages", es: "Idiomas" } as Text,
  languages: {
    en: "Spanish, native. English, advanced (C1).",
    es: "Español, nativo. Inglés, avanzado (C1).",
  } as Text,
  cvCta: { en: "Download CV", es: "Descargar CV" } as Text,
  certsCta: { en: "See certificates", es: "Ver certificados" } as Text,
};
