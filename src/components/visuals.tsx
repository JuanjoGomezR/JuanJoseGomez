import Image from "next/image";
import type { Locale } from "@/content/i18n";
import type { Project, Shot } from "@/content/projects";

type Size = "stage" | "hero" | "thumb";

export function Laptop({
  shot,
  lang,
  size = "stage",
  priority,
}: {
  shot: Shot;
  lang: Locale;
  size?: Size;
  priority?: boolean;
}) {
  return (
    <div className="laptop" data-size={size}>
      <div className="laptop-lid">
        <div className="laptop-screen">
          <Image
            src={shot.src}
            alt={shot.alt[lang]}
            width={shot.width}
            height={shot.height}
            sizes={size === "hero" ? "(max-width: 768px) 92vw, 960px" : "(max-width: 768px) 86vw, 620px"}
            priority={priority}
          />
        </div>
      </div>
      <div className="laptop-base" />
    </div>
  );
}

export function Phone({
  shot,
  lang,
  size = "stage",
  priority,
}: {
  shot: Shot;
  lang: Locale;
  size?: Size;
  priority?: boolean;
}) {
  return (
    <div className="phone" data-size={size}>
      <div className="phone-screen">
        <Image
          src={shot.src}
          alt={shot.alt[lang]}
          width={shot.width}
          height={shot.height}
          sizes="(max-width: 768px) 60vw, 300px"
          priority={priority}
        />
      </div>
    </div>
  );
}

export function Terminal({ size = "stage" }: { size?: Size }) {
  return (
    <div className="terminal" data-size={size} aria-hidden={size === "thumb"}>
      <div className="terminal-bar">
        <span />
        <span />
        <span />
      </div>
      {size !== "thumb" && (
        <pre className="terminal-body">
          <span className="t-dim">$ </span>
          {'curl "localhost:3000/equipos?categoria=audio&disponible=true"\n\n'}
          <span className="t-ok">HTTP/1.1 200 OK</span>
          {"\n"}
          {`[
  {
    "id": 4,
    "nombre": "Consola de sonido",
    "categoria": "audio",
    "disponible": true
  },
  {
    "id": 9,
    "nombre": "Micrófono inalámbrico",
    "categoria": "audio",
    "disponible": true
  }
]`}
          {"\n\n"}
          <span className="t-dim">$ </span>
          {'curl -X DELETE localhost:3000/equipos/abc\n\n'}
          <span className="t-warn">HTTP/1.1 400 Bad Request</span>
          {'\n{ "error": "El id debe ser un número entero positivo" }'}
        </pre>
      )}
    </div>
  );
}

const rows = [
  { req: "Experiencia acreditada", state: "ok", label: "Cumple" },
  { req: "Capacidad financiera", state: "ok", label: "Cumple" },
  { req: "Índice de liquidez", state: "no", label: "No cumple" },
  { req: "RUP vigente", state: "wait", label: "Pendiente" },
  { req: "Capacidad organizacional", state: "ok", label: "Cumple" },
];

export function DocumentStack({ size = "stage" }: { size?: Size }) {
  return (
    <div className="docs" data-size={size} aria-hidden={size === "thumb"}>
      <div className="doc doc-back" />
      <div className="doc doc-mid" />
      <div className="doc doc-front">
        {size === "thumb" ? (
          <div className="doc-lines">
            <i />
            <i />
            <i />
          </div>
        ) : (
          <>
            <p className="doc-kicker">Licitación pública LP-014-2026</p>
            <p className="doc-title">Análisis de habilitación</p>
            <ul className="doc-rows">
              {rows.map((r) => (
                <li key={r.req}>
                  <span>{r.req}</span>
                  <em data-state={r.state}>{r.label}</em>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  lang,
  size = "stage",
  priority,
}: {
  project: Project;
  lang: Locale;
  size?: Size;
  priority?: boolean;
}) {
  const v = project.visual;
  switch (v.kind) {
    case "laptop":
      return <Laptop shot={v.shot} lang={lang} size={size} priority={priority} />;
    case "phone":
      return <Phone shot={v.shot} lang={lang} size={size} priority={priority} />;
    case "terminal":
      return <Terminal size={size} />;
    case "document":
      return <DocumentStack size={size} />;
  }
}

export function ShotCard({ shot, lang, sizes }: { shot: Shot; lang: Locale; sizes?: string }) {
  if (shot.device === "phone") {
    return <Phone shot={shot} lang={lang} size="hero" />;
  }
  if (shot.device === "laptop") {
    return <Laptop shot={shot} lang={lang} size="hero" />;
  }
  return (
    <div className="shot" style={{ maxWidth: Math.min(Math.round(shot.width * 1.6), 1100) }}>
      <Image
        src={shot.src}
        alt={shot.alt[lang]}
        width={shot.width}
        height={shot.height}
        sizes={sizes ?? "(max-width: 768px) 92vw, 1100px"}
      />
    </div>
  );
}
