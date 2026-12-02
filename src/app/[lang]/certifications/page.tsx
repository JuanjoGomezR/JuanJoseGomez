import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { certs } from "@/content/certs";
import { dict, isLocale, site } from "@/content/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/certifications">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return {
    title: dict[lang].certsTitle,
    description: dict[lang].certsIntro,
    alternates: {
      canonical: `/${lang}/certifications`,
      languages: { en: "/en/certifications", es: "/es/certifications" },
    },
  };
}

export default async function CertificationsPage({
  params,
}: PageProps<"/[lang]/certifications">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dict[lang];

  return (
    <div className="about-page">
      <Header lang={lang} t={t} mode="page" />
      <main id="main" className="certs">
        <h1 className="certs-title">{t.certsTitle}</h1>
        <p className="certs-intro">{t.certsIntro}</p>
        <ul className="certs-grid">
          {certs.map((c) => (
            <li key={c.verify}>
              <a href={c.image.src} target="_blank" rel="noopener" className="cert-image">
                <Image
                  src={c.image.src}
                  alt={c.name}
                  width={c.image.width}
                  height={c.image.height}
                  sizes="(max-width: 860px) 92vw, 560px"
                  quality={90}
                />
              </a>
              <h2>{c.name}</h2>
              <p>
                {c.issuer}. {t.issued} {c.date[lang]}
              </p>
              {c.note && <p className="cert-note">{c.note[lang]}</p>}
              <a href={c.verify} target="_blank" rel="noopener" className="cert-verify">
                {t.verify}
              </a>
            </li>
          ))}
        </ul>
      </main>
      <footer className="page-footer">
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <span>{t.footerRight}</span>
      </footer>
    </div>
  );
}
