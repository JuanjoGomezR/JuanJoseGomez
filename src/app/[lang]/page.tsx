import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ProjectsDock } from "@/components/ProjectsDock";
import { Thumb } from "@/components/Thumb";
import { ProjectStage } from "@/components/ProjectStage";
import { ProjectVisual } from "@/components/visuals";
import { dict, isLocale, site } from "@/content/i18n";
import { projects } from "@/content/projects";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];

  return (
    <>
      <Header
        lang={lang}
        t={t}
        mode="home"
        projectsSlot={
          <ProjectsDock
            items={projects.map((p) => ({
              slug: p.slug,
              name: p.name,
              category: p.category[lang],
              href: `/${lang}/work/${p.slug}`,
              thumb: <Thumb project={p} />,
            }))}
            label={t.projects}
            homeHref={`/${lang}`}
            closeLabel={t.close}
            openAtTop={false}
          />
        }
      />
      <main id="main" className="home">
        <section className="intro">
          <h1 className="intro-title">{t.introTitle}</h1>
          <p className="intro-body">{t.introBody}</p>
          <ul className="intro-links">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.cv[lang]} target="_blank" rel="noopener">
                {t.cv}
              </a>
            </li>
          </ul>
          <a href="#work" className="scroll-cue">
            <span className="scroll-circle" aria-hidden>
              <svg viewBox="0 0 16 16" width="16" height="16">
                <path d="M8 2v11M3.5 8.5L8 13l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </span>
            <span className="scroll-text">
              <span>{t.scrollCue}</span>
              <span>{t.scrollHint}</span>
            </span>
          </a>
        </section>

        <div id="work" className="work">
          {projects.map((p, i) => (
            <ProjectStage
              key={p.slug}
              href={`/${lang}/work/${p.slug}`}
              name={p.name}
              category={p.category[lang]}
              year={p.year[lang]}
              tagline={p.tagline[lang]}
              cta={t.viewProject}
              fan={p.fan}
            >
              <ProjectVisual project={p} lang={lang} priority={i === 0} />
            </ProjectStage>
          ))}
        </div>
      </main>
      <footer className="home-footer">
        <span>{t.footerLeft}</span>
        <span>{t.footerRight}</span>
      </footer>
    </>
  );
}
