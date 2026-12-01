import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ProjectsDock } from "@/components/ProjectsDock";
import { Thumb } from "@/components/Thumb";
import { ProjectVisual, ShotView } from "@/components/visuals";
import { dict, isLocale, locales, site } from "@/content/i18n";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !isLocale(lang)) return {};
  return {
    title: p.name,
    description: p.tagline[lang],
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: { en: `/en/work/${slug}`, es: `/es/work/${slug}` },
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!project || !isLocale(lang)) notFound();
  const t = dict[lang];

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const dockItems = projects.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category[lang],
    href: `/${lang}/work/${p.slug}`,
    thumb: <Thumb project={p} />,
  }));

  const phones = project.gallery.filter((s) => s.device === "phone");
  const others = project.gallery.filter((s) => s.device !== "phone");

  return (
    <div className="project-page">
      <Header
        lang={lang}
        t={t}
        mode="project"
        projectsSlot={
          <ProjectsDock
            items={dockItems}
            current={slug}
            label={t.projects}
            homeHref={`/${lang}`}
            closeLabel={t.close}
          />
        }
      />

      <main id="main">
        <section className="p-hero">
          <h1 className="p-title" data-long={project.name.length > 10 ? "true" : undefined}>
            {project.name}
          </h1>
          <div className="p-visual">
            <ProjectVisual project={project} lang={lang} size="hero" priority />
          </div>
          <p className="p-tagline">{project.tagline[lang]}</p>
        </section>

        <section className="p-summary" aria-label={project.name}>
          <dl className="p-meta">
            <div>
              <dt>{t.role_label}</dt>
              <dd>{project.role[lang]}</dd>
            </div>
            <div>
              <dt>{t.year_label}</dt>
              <dd>{project.year[lang]}</dd>
            </div>
            <div>
              <dt>{t.stack_label}</dt>
              <dd>
                <ul className="stack-list">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </dd>
            </div>
            {project.links.length > 0 && (
              <div>
                <dt>{t.links_label}</dt>
                <dd>
                  <ul className="link-list">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener">
                          {l.label[lang]}
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
          <div className="p-story">
            <h2>{t.problem_label}</h2>
            <p>{project.problem[lang]}</p>
            <h2>{t.built_label}</h2>
            <p>{project.built[lang]}</p>
            <h2>{t.result_label}</h2>
            <p className="p-result">{project.result[lang]}</p>
          </div>
        </section>

        {project.gallery.length > 0 && (
          <section className="p-gallery">
            {phones.length > 0 && (
              <div className="phone-row">
                {phones.map((s) => (
                  <figure key={s.src} className="p-figure">
                    <ShotView shot={s} lang={lang} size="gallery" />
                    <figcaption>{s.alt[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            {others.map((s) => (
              <figure key={s.src} className="p-figure">
                <ShotView shot={s} lang={lang} size="gallery" />
                <figcaption>{s.alt[lang]}</figcaption>
              </figure>
            ))}
          </section>
        )}

        <section className="p-decisions">
          <h2>{t.decisions}</h2>
          <div className="decision-grid">
            {project.decisions.map((d) => (
              <article key={d.title.en}>
                <h3>{d.title[lang]}</h3>
                <p>{d.body[lang]}</p>
              </article>
            ))}
          </div>
        </section>

        <Link href={`/${lang}/work/${next.slug}`} className="p-next">
          <span className="p-next-label">{t.next}</span>
          <span className="p-next-name">{next.name}</span>
          <span className="p-next-thumb" aria-hidden>
            <Thumb project={next} />
          </span>
        </Link>
      </main>

      <footer className="page-footer">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <span>{t.footerRight}</span>
      </footer>
    </div>
  );
}
