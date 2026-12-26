import type { Text } from "./i18n";

export type Cert = {
  name: string;
  issuer: string;
  date: Text;
  image: { src: string; width: number; height: number };
  verify: string;
  note?: Text;
};

export const certs: Cert[] = [
  {
    name: "Prepare Data for Exploration",
    issuer: "Google, Coursera",
    date: { en: "Dec 2026", es: "dic. 2026" },
    image: { src: "/media/certs/google-prepare-data.webp", width: 834, height: 641 },
    verify: "https://coursera.org/verify/MEZ52MLSPY7J",
    note: {
      en: "Third course of the Google Data Analytics Professional Certificate, which I'm taking now.",
      es: "Tercer curso del Google Data Analytics Professional Certificate, que estoy haciendo ahora.",
    },
  },
  {
    name: "Ask Questions to Make Data-Driven Decisions",
    issuer: "Google, Coursera",
    date: { en: "Dec 2026", es: "dic. 2026" },
    image: { src: "/media/certs/google-ask-questions.webp", width: 834, height: 641 },
    verify: "https://coursera.org/verify/ADN2MMI61TC8",
    note: {
      en: "Second course of the Google Data Analytics Professional Certificate.",
      es: "Segundo curso del Google Data Analytics Professional Certificate.",
    },
  },
  {
    name: "Power BI for Beginners: Interactive Dashboard Fundamentals",
    issuer: "Coursera",
    date: { en: "Dec 2026", es: "dic. 2026" },
    image: { src: "/media/certs/powerbi-beginners.webp", width: 834, height: 641 },
    verify: "https://coursera.org/verify/0SGY6KG6LWB2",
  },
  {
    name: "Foundations: Data, Data, Everywhere",
    issuer: "Google, Coursera",
    date: { en: "Dec 2026", es: "dic. 2026" },
    image: { src: "/media/certs/google-data.webp", width: 1400, height: 1082 },
    verify: "https://coursera.org/verify/64AO1AJIUEZG",
    note: {
      en: "First course of the Google Data Analytics Professional Certificate.",
      es: "Primer curso del Google Data Analytics Professional Certificate.",
    },
  },
  {
    name: "Salesforce Foundations and Developer Fundamentals",
    issuer: "Packt, Coursera",
    date: { en: "Sep 2026", es: "sept. 2026" },
    image: { src: "/media/certs/salesforce.webp", width: 1230, height: 928 },
    verify: "https://coursera.org/verify/SVZ4ECAFV6J7",
  },
  {
    name: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan, Coursera",
    date: { en: "May 2026", es: "may. 2026" },
    image: { src: "/media/certs/python.webp", width: 1230, height: 928 },
    verify: "https://coursera.org/verify/ZD24EQWFUITN",
  },
  {
    name: "Foundations of Coding: Back-End",
    issuer: "Microsoft, Coursera",
    date: { en: "Sep 2025", es: "sept. 2025" },
    image: { src: "/media/certs/backend.webp", width: 1230, height: 928 },
    verify: "https://coursera.org/verify/QMR42FVNCJ7N",
  },
  {
    name: "EF SET English Certificate 73/100",
    issuer: "EF SET",
    date: { en: "Aug 2025", es: "ago. 2025" },
    image: { src: "/media/certs/efset.webp", width: 1040, height: 1010 },
    verify: "https://cert.efset.org/ScqjLU",
  },
];
