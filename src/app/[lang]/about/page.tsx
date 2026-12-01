import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { about } from "@/content/about";
import { dict, isLocale, site } from "@/content/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: about.title[lang],
    description: about.intro[lang],
    alternates: { canonical: `/${lang}/about`, languages: { en: "/en/about", es: "/es/about" } },
  };
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];

  return (
    <div className="about-page">
      <Header lang={lang} t={t} mode="page" />
      <main id="main" className="about">
        <h1 className="sr-only">{about.title[lang]}</h1>
        <p className="about-intro">{about.intro[lang]}</p>
        <div className="about-body">
          {about.body.map((p) => (
            <p key={p.en}>{p[lang]}</p>
          ))}
          <p className="about-actions">
            <a href={site.cv[lang]} target="_blank" rel="noopener">
              {about.cvCta[lang]}
            </a>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>

        <section className="about-section">
          <h2>{about.experienceTitle[lang]}</h2>
          <ul className="row-list">
            {about.experience.map((e) => (
              <li key={e.org}>
                <div className="row-head">
                  <span className="row-org">{e.org}</span>
                  <span className="row-role">{e.role[lang]}</span>
                  <span className="row-when">{e.when[lang]}</span>
                </div>
                <p>{e.text[lang]}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-section">
          <h2>{about.educationTitle[lang]}</h2>
          <ul className="row-list">
            <li>
              <div className="row-head">
                <span className="row-org">{about.education.org}</span>
                <span className="row-role">{about.education.role[lang]}</span>
                <span className="row-when">{about.education.when[lang]}</span>
              </div>
            </li>
          </ul>
        </section>

        <section className="about-section">
          <h2>{about.certTitle[lang]}</h2>
          <ul className="row-list">
            {about.certs.map((c) => (
              <li key={c.name}>
                <div className="row-head">
                  <span className="row-org">{c.name}</span>
                  <span className="row-role">{c.by}</span>
                  <span className="row-when">{c.year}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="about-section">
          <h2>{about.skillsTitle[lang]}</h2>
          <ul className="row-list">
            {about.skills.map((s) => (
              <li key={s.group.en}>
                <div className="row-head">
                  <span className="row-org">{s.group[lang]}</span>
                  <span className="row-role row-wide">{s.items}</span>
                </div>
              </li>
            ))}
            <li>
              <div className="row-head">
                <span className="row-org">{about.languagesTitle[lang]}</span>
                <span className="row-role row-wide">{about.languages[lang]}</span>
              </div>
            </li>
          </ul>
        </section>
      </main>
      <footer className="page-footer">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <span>{t.footerRight}</span>
      </footer>
    </div>
  );
}
