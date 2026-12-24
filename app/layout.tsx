import type { Metadata, Viewport } from "next";
import { JsonLd } from "@/components/portfolio/JsonLd";
import { services } from "@/data/services";
import { SITE, TELEGRAM, personId } from "@/lib/site";
import "./globals.css";

const siteTitle = "Создание сайтов под ключ, Telegram-ботов и AI-сервисов | Валера Масюта";
const siteDescription = "Делаю сайты под ключ: лендинги, сайты компаний, интернет-магазины, а также Telegram-ботов и AI-автоматизацию. 21 работа, которую можно открыть.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: SITE },
  authors: [{ name: "Валера Масюта", url: SITE }],
  creator: "Валера Масюта",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, yandex: process.env.YANDEX_VERIFICATION },
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    url: SITE,
    locale: "ru_RU",
    siteName: "Валера Масюта",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Валера Масюта: сайты под ключ, Telegram-боты и AI-сервисы" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const graph = [
  {
    "@type": "Person",
    "@id": personId,
    name: "Валера Масюта",
    alternateName: ["Valera Masiuta", "Валерий Масюта", "Valery Masiuta"],
    url: SITE,
    jobTitle: "Веб-разработчик и дизайнер",
    description: siteDescription,
    knowsAbout: [...services.map((item) => item.h1), "Next.js", "WordPress", "Framer", "UI/UX-дизайн"],
    knowsLanguage: "ru",
    sameAs: ["https://github.com/JohnnyChepania", TELEGRAM, "https://clientradar-jobs.github.io/"],
  },
  { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Валера Масюта", alternateName: "Valera Masiuta", url: SITE, inLanguage: "ru", description: siteDescription, publisher: { "@id": personId } },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>
        {children}
        <JsonLd graph={graph} />
      </body>
    </html>
  );
}
