export const SITE = "https://portfolio-dun-theta-9bkg4wabky.vercel.app";
export const TELEGRAM = "https://t.me/valery_masiuta";
/** Дата последней правки текстов: уходит в sitemap и разметку */
export const UPDATED = "2026-12-24";

type Crumb = { name: string; path: string };

export const personId = `${SITE}/#person`;

export function breadcrumbs(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Главная", path: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export type Faq = [question: string, answer: string];

export function faqPage(items: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: items.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
  };
}
