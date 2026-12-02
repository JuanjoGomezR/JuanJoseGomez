import type { Text } from "./i18n";

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: Text;
  device: "browser" | "phone";
  tone?: "dark" | "light";
};

export type Visual = { kind: "shot"; shot: Shot } | { kind: "terminal" };

export type Mark =
  | { kind: "logo"; src: string; width: number; height: number; bg: string }
  | { kind: "monogram"; text: string; bg: string; color: string }
  | { kind: "terminal" };

export type Project = {
  slug: string;
  name: string;
  year: Text;
  category: Text;
  tagline: Text;
  role: Text;
  problem: Text;
  built: Text;
  result: Text;
  stack: string[];
  links: { label: Text; href: string }[];
  decisions: { title: Text; body: Text }[];
  visual: Visual;
  mark: Mark;
  fan: Shot[];
  gallery: Shot[];
};

const shot = (
  src: string,
  width: number,
  height: number,
  en: string,
  es: string,
  device: Shot["device"] = "browser",
  tone: Shot["tone"] = "dark",
): Shot => ({ src, width, height, alt: { en, es }, device, tone });

const connex = {
  dashboard: shot(
    "/media/connexfl/dashboard.webp",
    2400,
    1182,
    "Dashboard with companies, tenders and analyses",
    "Dashboard con empresas, pliegos y análisis",
  ),
  empresas: shot(
    "/media/connexfl/empresas.webp",
    2400,
    660,
    "Client companies registered for analysis",
    "Empresas cliente registradas para análisis",
    "browser",
    "light",
  ),
  analisis: shot(
    "/media/connexfl/analisis.webp",
    2400,
    740,
    "Company profile with documents, strengths and weaknesses found by the AI",
    "Perfil de empresa con documentos, fortalezas y debilidades encontradas por la IA",
    "browser",
    "light",
  ),
  n8n: shot(
    "/media/connexfl/n8n.webp",
    2400,
    1264,
    "n8n workflow node choosing the Claude model for each step",
    "Nodo de n8n eligiendo el modelo de Claude para cada paso",
  ),
};

const magik = {
  events: shot(
    "/media/magik/events-list.webp",
    2400,
    1169,
    "Events list with filters by client, year, type and place",
    "Lista de eventos con filtros por cliente, año, tipo y lugar",
  ),
  event: shot(
    "/media/magik/event.webp",
    2400,
    1169,
    "Event detail with its quotes, service orders and files",
    "Detalle de un evento con sus cotizaciones, órdenes de servicio y archivos",
  ),
  catalog: shot(
    "/media/magik/catalog-audio.webp",
    2400,
    1169,
    "Equipment catalog with default prices by category",
    "Catálogo de equipos con precios por defecto por categoría",
  ),
  portal: shot(
    "/media/magik/portal-hero.webp",
    2400,
    1169,
    "Public portal of the company",
    "Portal público de la empresa",
  ),
};

const coode = {
  landing: shot(
    "/media/coodetrans/landing-m.webp",
    780,
    1396,
    "Aula Coodetrans on a phone",
    "Aula Coodetrans en el celular",
    "phone",
    "light",
  ),
  login: shot(
    "/media/coodetrans/login-m.webp",
    780,
    1396,
    "Sign in with ID number and a 4 digit PIN",
    "Ingreso con cédula y un PIN de 4 dígitos",
    "phone",
    "light",
  ),
  home: shot(
    "/media/coodetrans/home.webp",
    247,
    480,
    "Driver home with overall progress and modules",
    "Inicio del conductor con progreso general y módulos",
    "phone",
    "light",
  ),
  desktop: shot(
    "/media/coodetrans/landing.webp",
    1470,
    779,
    "The same platform on a desktop screen",
    "La misma plataforma en una pantalla de escritorio",
    "browser",
    "light",
  ),
};

const fl = {
  dashboard: shot(
    "/media/fullegacy/dashboard-wide.webp",
    1600,
    1000,
    "Dashboard with units by product for the month",
    "Dashboard con unidades por producto del mes",
  ),
  upload: shot(
    "/media/fullegacy/upload.webp",
    1600,
    1270,
    "Upload screen for the Dropi export with previous uploads",
    "Pantalla para subir el archivo de Dropi con las cargas anteriores",
  ),
  report: shot(
    "/media/fullegacy/report.webp",
    1600,
    1270,
    "Ordered dispatch report grouped by product",
    "Reporte de despacho ordenado y agrupado por producto",
  ),
  history: shot(
    "/media/fullegacy/history.webp",
    1600,
    1270,
    "Monthly history with the Excel download",
    "Historial mensual con la descarga en Excel",
  ),
};

export const projects: Project[] = [
  {
    slug: "connexfl",
    name: "ConnexFL",
    year: { en: "2026", es: "2026" },
    category: { en: "AI platform", es: "Plataforma de IA" },
    tagline: {
      en: "Eligibility analysis for Colombian public tenders, with an AI reasoning engine and a person in the loop.",
      es: "Análisis de habilitación para licitaciones públicas en Colombia, con un motor de razonamiento de IA y una persona que confirma.",
    },
    role: {
      en: "Founder. Product, architecture and backend.",
      es: "Fundador. Producto, arquitectura y backend.",
    },
    problem: {
      en: "Lawyers who prepare bids for SECOP II read hundreds of pages by hand to check if a company meets every requirement of a tender. One missed requirement is enough to disqualify the bid. The idea came from watching a lawyer close to me do exactly that.",
      es: "Los abogados que preparan propuestas para el SECOP II leen cientos de páginas a mano para revisar si una empresa cumple cada requisito de una licitación. Basta con pasar uno por alto para que la propuesta quede por fuera. La idea salió de ver a una abogada cercana hacer exactamente eso.",
    },
    built: {
      en: "A platform where the lawyer registers client companies with their documents and uploads the tender with its annexes. It extracts the requirements, compares them with each company and returns a verdict per requirement with the reason behind it, plus strengths and weaknesses. The pipeline has four phases, from the draft tender to the annexes, and the score builds up across them.",
      es: "Una plataforma donde el abogado registra las empresas cliente con sus documentos y sube el pliego con sus anexos. Extrae los requisitos, los compara con cada empresa y entrega un veredicto por requisito con su razón, además de fortalezas y debilidades. El flujo tiene cuatro fases, desde el prepliego hasta los anexos, y el puntaje se va acumulando entre ellas.",
    },
    result: {
      en: "The cost of one analysis went from about USD 1.65 to about USD 0.10. The first two phases run end to end.",
      es: "El costo de un análisis bajó de unos 1.65 USD a unos 0.10 USD. Las dos primeras fases funcionan de punta a punta.",
    },
    stack: [
      "Claude API",
      "TypeScript",
      "Hono",
      "PostgreSQL",
      "Drizzle",
      "n8n",
      "Better Auth",
      "Docker",
      "Turborepo",
    ],
    links: [
      {
        label: { en: "Code on GitHub", es: "Código en GitHub" },
        href: "https://github.com/juanjosegomezreyes/connexFL",
      },
    ],
    decisions: [
      {
        title: { en: "Cheap model first, strong model second", es: "Primero el modelo barato, después el fuerte" },
        body: {
          en: "Haiku summarizes the long documents and Sonnet only reasons over what matters, with prompt caching on top. That is where most of the cost drop came from.",
          es: "Haiku resume los documentos largos y Sonnet solo razona sobre lo importante, con caché de prompts. De ahí salió la mayor parte del ahorro.",
        },
      },
      {
        title: { en: "Database writes belong to the backend", es: "Las escrituras van en el backend" },
        body: {
          en: "The Postgres nodes in n8n failed without telling anyone. I moved every critical write to authenticated backend endpoints and left n8n to orchestrate.",
          es: "Los nodos de Postgres en n8n fallaban sin avisar. Pasé todas las escrituras críticas a endpoints autenticados del backend y dejé a n8n solo para orquestar.",
        },
      },
      {
        title: { en: "AI suggests, people confirm", es: "La IA sugiere, la persona confirma" },
        body: {
          en: "The lawyer can mark each requirement as confirmed, not met or pending. That decision is stored next to the AI output instead of replacing it, so every verdict stays traceable.",
          es: "El abogado puede marcar cada requisito como confirmado, no cumple o pendiente. Esa decisión se guarda junto a la salida de la IA en lugar de reemplazarla, así cada veredicto queda trazable.",
        },
      },
    ],
    visual: { kind: "shot", shot: connex.dashboard },
    mark: { kind: "monogram", text: "CX", bg: "#e55a3c", color: "#ffffff" },
    fan: [connex.analisis, connex.empresas],
    gallery: [connex.empresas, connex.analisis, connex.n8n],
  },
  {
    slug: "magik",
    name: "MAGIK",
    year: { en: "2026", es: "2026" },
    category: { en: "Internal platform", es: "Plataforma interna" },
    tagline: {
      en: "Document management for an audiovisual production company, from the first quote to the event file.",
      es: "Gestión documental para una productora audiovisual, desde la primera cotización hasta el archivo del evento.",
    },
    role: {
      en: "Web developer intern. Full stack, focused on backend and security.",
      es: "Practicante de desarrollo web. Full stack, con foco en backend y seguridad.",
    },
    problem: {
      en: "MAGIK rents sound, lighting, video and LED screens for events. Their quotes, service orders and event files were spread across Drive, SharePoint and personal folders, and nobody could tell which version went to which client.",
      es: "MAGIK alquila sonido, iluminación, video y pantallas LED para eventos. Sus cotizaciones, órdenes de servicio y archivos de eventos estaban regados entre Drive, SharePoint y carpetas personales, y nadie sabía qué versión le había llegado a qué cliente.",
    },
    built: {
      en: "A system that brings events, quotes, service orders, the equipment catalog, providers and clients into one place, following ISO 15489 so every record can be traced. PDF and Excel documents are generated on the server.",
      es: "Un sistema que reúne eventos, cotizaciones, órdenes de servicio, el catálogo de equipos, proveedores y clientes en un solo lugar, siguiendo la ISO 15489 para que cada registro sea trazable. Los PDF y los Excel se generan en el servidor.",
    },
    result: {
      en: "Running in production with 344 automated tests and a deploy on every push.",
      es: "En producción con 344 pruebas automáticas y un despliegue en cada push.",
    },
    stack: ["Next.js", "TypeScript", "Firebase", "Firestore", "Zod", "Vercel"],
    links: [
      {
        label: { en: "Live site", es: "Sitio en vivo" },
        href: "https://magik-documental.vercel.app",
      },
      {
        label: { en: "Code on GitHub", es: "Código en GitHub" },
        href: "https://github.com/juanjosegomezreyes/magik-documental",
      },
    ],
    decisions: [
      {
        title: { en: "Stop trusting the cookie", es: "Dejar de confiar en la cookie" },
        body: {
          en: "30 of 32 API routes trusted a role cookie that anyone could edit. I moved JWT verification into one shared helper that every route now goes through.",
          es: "30 de 32 rutas de la API confiaban en una cookie de rol que cualquiera podía editar. Pasé la verificación del JWT a un solo helper compartido por el que ahora pasan todas las rutas.",
        },
      },
      {
        title: { en: "No duplicate document numbers", es: "Sin números de documento repetidos" },
        body: {
          en: "Numbering runs inside atomic Firestore transactions, so two people saving at the same time never get the same number.",
          es: "La numeración corre dentro de transacciones atómicas de Firestore, así dos personas que guardan al mismo tiempo nunca reciben el mismo número.",
        },
      },
      {
        title: { en: "The server does the math", es: "El servidor hace las cuentas" },
        body: {
          en: "Quote totals are recalculated on the server instead of trusting the numbers the browser sends.",
          es: "Los totales de las cotizaciones se recalculan en el servidor en vez de confiar en lo que manda el navegador.",
        },
      },
    ],
    visual: { kind: "shot", shot: magik.events },
    mark: { kind: "logo", src: "/media/logos/magik.png", width: 180, height: 85, bg: "#161618" },
    fan: [magik.event, magik.catalog],
    gallery: [magik.event, magik.catalog, magik.portal],
  },
  {
    slug: "coodetrans",
    name: "Aula Coodetrans",
    year: { en: "2026", es: "2026" },
    category: { en: "E-learning, freelance", es: "E-learning, freelance" },
    tagline: {
      en: "Training for 160 bus drivers, built for the phone they already carry.",
      es: "Formación para 160 conductores de bus, pensada para el celular que ya tienen.",
    },
    role: {
      en: "Freelance web developer, end to end.",
      es: "Desarrollador web freelance, de punta a punta.",
    },
    problem: {
      en: "A transport cooperative in Palmira had to train about 160 drivers in customer service, road safety and company culture. Most of them only use a phone, often with little data, and many don't use email.",
      es: "Una cooperativa de transporte de Palmira tenía que formar a unos 160 conductores en servicio al cliente, seguridad vial y cultura de la empresa. La mayoría solo usa el celular, muchas veces con pocos datos, y varios no usan correo.",
    },
    built: {
      en: "A mobile first platform with three panels: driver, facilitator and admin. Drivers sign in with their ID number and a PIN. It has exams, PDF certificates, Excel progress reports and a daily scheduled job that is monitored.",
      es: "Una plataforma pensada primero para el celular, con tres paneles: conductor, facilitador y administrador. Los conductores entran con su cédula y un PIN. Tiene exámenes, certificados en PDF, reportes de avance en Excel y una tarea diaria programada y monitoreada.",
    },
    result: {
      en: "Delivered by modules under formal change control, running on the cooperative's own domain.",
      es: "Entregada por módulos con control de cambios formal, funcionando en el dominio propio de la cooperativa.",
    },
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    links: [
      {
        label: { en: "Live site", es: "Sitio en vivo" },
        href: "https://aula.coodetranspalmira.com",
      },
    ],
    decisions: [
      {
        title: { en: "Security in two layers", es: "Seguridad en dos capas" },
        body: {
          en: "Row Level Security in PostgreSQL plus a role check in every server action. Unit unlocking, exam grading and minimum study time are all verified on the server.",
          es: "Row Level Security en PostgreSQL más una verificación de rol en cada server action. El desbloqueo de unidades, la calificación de exámenes y el tiempo mínimo de estudio se validan en el servidor.",
        },
      },
      {
        title: { en: "Frozen tabs, inflated hours", es: "Pestañas congeladas, horas infladas" },
        body: {
          en: "Phones froze open tabs and some sessions showed up to 16 hours of study. A server side expiry guard fixed the tracking.",
          es: "Los celulares congelaban pestañas abiertas y algunas sesiones marcaban hasta 16 horas de estudio. Un límite de expiración en el servidor arregló el conteo.",
        },
      },
      {
        title: { en: "Simple sign in on purpose", es: "Ingreso simple a propósito" },
        body: {
          en: "ID number and PIN instead of email and password, because that is what the drivers actually have at hand.",
          es: "Cédula y PIN en lugar de correo y contraseña, porque eso es lo que los conductores tienen a la mano.",
        },
      },
    ],
    visual: { kind: "shot", shot: coode.landing },
    mark: { kind: "logo", src: "/media/logos/coodetrans.png", width: 240, height: 190, bg: "#eef3fc" },
    fan: [coode.login, coode.home],
    gallery: [coode.landing, coode.login, coode.desktop],
  },
  {
    slug: "fullegacy",
    name: "FULLEGACY",
    year: { en: "2026", es: "2026" },
    category: { en: "Internal tool, freelance", es: "Herramienta interna, freelance" },
    tagline: {
      en: "Turns raw Dropi exports into the reports a fulfillment team works with every day.",
      es: "Convierte las exportaciones de Dropi en los reportes con los que un equipo de fulfillment trabaja cada día.",
    },
    role: {
      en: "Freelance developer, end to end.",
      es: "Desarrollador freelance, de punta a punta.",
    },
    problem: {
      en: "A logistics and warehousing business exported its orders from Dropi to Excel and then sorted, grouped and counted them by hand every day before dispatch.",
      es: "Un negocio de logística y bodegaje exportaba sus pedidos de Dropi a Excel y después los ordenaba, agrupaba y contaba a mano todos los días antes de despachar.",
    },
    built: {
      en: "A web app where the team uploads the Dropi export. A parser reads the file, the database registers new orders and skips the ones it already has, and the server builds a branded dispatch report grouped by product. It also produces a monthly history workbook with one sheet per product and a dashboard of orders and units. Access is limited to an allowlist of Google accounts.",
      es: "Una app web donde el equipo sube el archivo de Dropi. Un parser lee el archivo, la base de datos registra los pedidos nuevos y omite los que ya tiene, y el servidor arma un reporte de despacho con la marca del cliente, agrupado por producto. También genera un Excel de historial mensual con una hoja por producto y un dashboard de pedidos y unidades. Solo entran las cuentas de Google autorizadas.",
    },
    result: {
      en: "The daily report went from manual work in Excel to one upload and one download.",
      es: "El reporte diario pasó de ser trabajo manual en Excel a una carga y una descarga.",
    },
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "ExcelJS",
      "PGlite",
      "Vercel Cron",
    ],
    links: [
      {
        label: { en: "Code on GitHub", es: "Código en GitHub" },
        href: "https://github.com/juanjosegomezreyes/FULLEGACY",
      },
    ],
    decisions: [
      {
        title: { en: "The database does the heavy lifting", es: "La base de datos hace el trabajo pesado" },
        body: {
          en: "Ingestion, daily totals and the monthly history run as SQL functions in Postgres, behind Row Level Security and explicit grants. Uploading the same file twice never double counts.",
          es: "La ingesta, los totales diarios y el historial mensual corren como funciones SQL en Postgres, detrás de Row Level Security y permisos explícitos. Subir el mismo archivo dos veces nunca cuenta doble.",
        },
      },
      {
        title: { en: "Tested against real Postgres", es: "Probado contra Postgres de verdad" },
        body: {
          en: "The SQL logic and the reports are tested with PGlite, a Postgres that runs in memory, so the tests exercise the same functions production uses.",
          es: "La lógica SQL y los reportes se prueban con PGlite, un Postgres que corre en memoria, así las pruebas ejercitan las mismas funciones que usa producción.",
        },
      },
      {
        title: { en: "Small things that keep it alive", es: "Detalles que lo mantienen vivo" },
        body: {
          en: "A daily Vercel Cron keeps the free Supabase project from pausing, and Healthchecks.io sends an alert if that job ever stops running.",
          es: "Un Vercel Cron diario evita que el proyecto gratuito de Supabase se pause, y Healthchecks.io avisa si esa tarea deja de correr.",
        },
      },
    ],
    visual: { kind: "shot", shot: fl.dashboard },
    mark: { kind: "logo", src: "/media/logos/fullegacy.png", width: 380, height: 190, bg: "#fcf3de" },
    fan: [fl.report, fl.history],
    gallery: [fl.upload, fl.report, fl.history],
  },
  {
    slug: "inventory-api",
    name: "Inventory API",
    year: { en: "2026", es: "2026" },
    category: { en: "Personal project", es: "Proyecto personal" },
    tagline: {
      en: "A REST API written line by line, to know exactly what every part of a backend does.",
      es: "Una API REST escrita línea por línea, para saber exactamente qué hace cada parte de un backend.",
    },
    role: {
      en: "Everything, written by hand.",
      es: "Todo, escrito a mano.",
    },
    problem: {
      en: "I wanted proof, for myself first, that I can write backend code on my own and explain every line of it in an interview.",
      es: "Quería una prueba, primero para mí, de que puedo escribir código backend por mi cuenta y explicar cada línea en una entrevista.",
    },
    built: {
      en: "An API for an equipment rental inventory with full CRUD, filters by category and availability, input validation and consistent status codes, with PostgreSQL running in Docker.",
      es: "Una API para el inventario de un alquiler de equipos con CRUD completo, filtros por categoría y disponibilidad, validación de entradas y códigos de estado consistentes, con PostgreSQL corriendo en Docker.",
    },
    result: {
      en: "It grows with my study plan. TypeScript, tests and authentication come next.",
      es: "Crece junto con mi plan de estudio. Lo siguiente es TypeScript, pruebas y autenticación.",
    },
    stack: ["Node.js", "Express", "PostgreSQL", "Docker", "Zod"],
    links: [
      {
        label: { en: "Code on GitHub", es: "Código en GitHub" },
        href: "https://github.com/juanjosegomezreyes/inventory-api",
      },
    ],
    decisions: [
      {
        title: { en: "Validate at the door", es: "Validar en la entrada" },
        body: {
          en: "Zod schemas for params, query and body, checked with a single safeParse before anything touches the database.",
          es: "Esquemas de Zod para params, query y body, revisados con un solo safeParse antes de tocar la base de datos.",
        },
      },
      {
        title: { en: "Parameterized queries only", es: "Solo consultas parametrizadas" },
        body: {
          en: "No string concatenation in SQL. Filters are built dynamically but values always travel as parameters.",
          es: "Nada de concatenar strings en el SQL. Los filtros se arman de forma dinámica pero los valores siempre viajan como parámetros.",
        },
      },
      {
        title: { en: "Status codes that mean something", es: "Códigos de estado con sentido" },
        body: {
          en: "200, 201, 204, 400 and 404 used the same way across every route, so the client always knows what happened.",
          es: "200, 201, 204, 400 y 404 usados igual en todas las rutas, así el cliente siempre sabe qué pasó.",
        },
      },
    ],
    visual: { kind: "terminal" },
    mark: { kind: "terminal" },
    fan: [],
    gallery: [],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
