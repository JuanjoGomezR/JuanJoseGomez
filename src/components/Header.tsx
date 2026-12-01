"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site, type Dict, type Locale } from "@/content/i18n";

export function Header({
  lang,
  t,
  mode,
  projectsSlot,
}: {
  lang: Locale;
  t: Dict;
  mode: "home" | "project" | "page";
  projectsSlot?: ReactNode;
}) {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <header className="site-header" data-mode={mode}>
      <a href="#main" className="skip-link">
        {t.skip}
      </a>
      <nav className="header-left" aria-label="Primary">
        <Link href={`/${lang}/about`} className="nav-link">
          {t.about}
        </Link>
        <button
          type="button"
          className="nav-link"
          aria-expanded={contactOpen}
          aria-controls="contact-panel"
          onClick={() => setContactOpen((v) => !v)}
        >
          {t.contact}
        </button>
        <Link href={`/${lang}/certifications`} className="nav-link">
          {t.certifications}
        </Link>
        <ContactPanel open={contactOpen} onClose={() => setContactOpen(false)} t={t} lang={lang} />
      </nav>

      {mode === "project" ? (
        <span className="header-name" aria-hidden />
      ) : (
        <Link href={`/${lang}`} className="header-name" aria-label={`${site.name}, home`}>
          <span>{site.name}</span>
          <span>{t.role}</span>
        </Link>
      )}

      <div className="header-right">
        {projectsSlot ?? (
          <Link
            href={`/${lang}`}
            className="nav-link pill"
            aria-current={mode === "home" ? "page" : undefined}
          >
            {t.projects}
          </Link>
        )}
        <a href={site.cv[lang]} className="nav-link" target="_blank" rel="noopener">
          {t.cv}
        </a>
        <LangToggle lang={lang} label={t.language} />
      </div>
    </header>
  );
}

function LangToggle({ lang, label }: { lang: Locale; label: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  const rest = pathname.replace(/^\/(en|es)/, "");
  return (
    <div className="lang" role="group" aria-label={label}>
      {(["en", "es"] as const).map((l) => (
        <Link
          key={l}
          href={`/${l}${rest}`}
          hrefLang={l}
          aria-current={l === lang ? "true" : undefined}
          className="lang-option"
          scroll={false}
        >
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}

function ContactPanel({
  open,
  onClose,
  t,
  lang,
}: {
  open: boolean;
  onClose: () => void;
  t: Dict;
  lang: Locale;
}) {
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (ref.current && !ref.current.contains(target) && !(target as HTMLElement).closest?.("[aria-controls='contact-panel']")) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [open, onClose]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="contact-panel"
          ref={ref}
          className="contact-panel"
          initial={{ opacity: 0, y: -6, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
          transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <a href={`mailto:${site.email}`} className="contact-email">
            {site.email}
          </a>
          <button type="button" onClick={copy} className="contact-copy">
            {copied ? t.copied : t.copyEmail}
          </button>
          <div className="contact-links">
            <a href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener">
              GitHub
            </a>
            <a href={site.cv[lang]} target="_blank" rel="noopener">
              {t.cv}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
