import Image from "next/image";
import type { Locale } from "@/content/i18n";
import type { Project, Shot } from "@/content/projects";

type Size = "stage" | "hero" | "gallery";

const sizesFor: Record<Size, string> = {
  stage: "(max-width: 768px) 90vw, 760px",
  hero: "(max-width: 768px) 94vw, 1100px",
  gallery: "(max-width: 768px) 94vw, 1180px",
};

export function Browser({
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
    <div className="browser" data-tone={shot.tone ?? "dark"} data-size={size}>
      <div className="browser-bar" aria-hidden>
        <span />
        <span />
        <span />
      </div>
      <Image
        src={shot.src}
        alt={shot.alt[lang]}
        width={shot.width}
        height={shot.height}
        sizes={sizesFor[size]}
        priority={priority}
        quality={90}
      />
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
          sizes="(max-width: 768px) 64vw, 320px"
          priority={priority}
          quality={90}
        />
      </div>
    </div>
  );
}

export function Terminal({ size = "stage" }: { size?: Size }) {
  return (
    <div className="terminal" data-size={size}>
      <div className="terminal-bar" aria-hidden>
        <span />
        <span />
        <span />
      </div>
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
        {"curl -X DELETE localhost:3000/equipos/abc\n\n"}
        <span className="t-warn">HTTP/1.1 400 Bad Request</span>
        {'\n{ "error": "El id debe ser un número entero positivo" }'}
      </pre>
    </div>
  );
}

export function ShotView({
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
  return shot.device === "phone" ? (
    <Phone shot={shot} lang={lang} size={size} priority={priority} />
  ) : (
    <Browser shot={shot} lang={lang} size={size} priority={priority} />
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
  if (v.kind === "terminal") return <Terminal size={size} />;
  return <ShotView shot={v.shot} lang={lang} size={size} priority={priority} />;
}
