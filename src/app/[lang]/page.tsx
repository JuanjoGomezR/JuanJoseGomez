import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { ProjectStage } from "@/components/ProjectStage";
import { ProjectVisual } from "@/components/visuals";
import { dict, isLocale } from "@/content/i18n";
import { projects } from "@/content/projects";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];

  return (
    <>
      <Header lang={lang} t={t} mode="home" />
      <main id="main" className="home">
        <h1 className="sr-only">
          {t.projects}, Juan José Gómez
        </h1>
        {projects.map((p, i) => (
          <ProjectStage
            key={p.slug}
            href={`/${lang}/work/${p.slug}`}
            name={p.name}
            category={p.category[lang]}
            fan={p.fan}
            label={`${p.name}, ${p.category[lang]}. ${p.tagline[lang]}`}
          >
            <ProjectVisual project={p} lang={lang} priority={i === 0} />
          </ProjectStage>
        ))}
      </main>
      <footer className="home-footer">
        <span>{t.footerLeft}</span>
        <span>{t.footerRight}</span>
      </footer>
    </>
  );
}
