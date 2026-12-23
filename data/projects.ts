import { SITE } from "@/lib/site";

export type ProjectCategory = "Web" | "SaaS" | "AI" | "Bots" | "Automation";

export type Project = {
  id: string;
  title: string;
  kind: string;
  categories: ProjectCategory[];
  description: string;
  stack: string[];
  url: string;
  /** Имя набора скриншотов в /public/work: <shot>-cover, -page, -phone */
  shot: string;
  /** Цвета карточки взяты из палитры самого сайта */
  bg: string;
  fg: string;
  concept?: boolean;
  secondary?: { label: string; url: string };
  facts?: { value: string; label: string }[];
  factsNote?: string;
};

export const projects: Project[] = [
  {
    id: "clientradar",
    title: "ClientRadar",
    kind: "Сайт и Telegram-бот",
    categories: ["Bots", "Automation", "Web"],
    description: "Парсер читает Telegram-чаты с вакансиями, отбирает заказы по нише и присылает их фрилансеру вместе с контактом заказчика. К боту сделан сайт с каталогом ниш и блогом.",
    stack: ["Astro", "Telegram", "Парсер"],
    url: "https://clientradar-jobs.github.io/",
    secondary: { label: "Открыть бота", url: "https://t.me/clientradar_jobs_bot" },
    facts: [
      { value: "8 131", label: "вакансия за 30 дней" },
      { value: "160+", label: "чатов и каналов" },
      { value: "87%", label: "с контактом заказчика" },
    ],
    factsNote: "Данные парсера на 18 декабря 2026",
    shot: "radar",
    bg: "#ffd400",
    fg: "#15130a",
  },
  {
    id: "pnevmopochta",
    title: "Пневмопочта",
    kind: "Автоматизация заявок",
    categories: ["Automation", "AI"],
    description: "Напишите заявку обычным текстом, и она уедет по трубам к нужному сотруднику. По дороге получит тему, срочность, контакты и черновик ответа.",
    stack: ["TypeScript", "Vite", "Машинное обучение"],
    url: `${SITE}/zayavki`,
    shot: "post",
    bg: "#a9efc9",
    fg: "#2b0a06",
    concept: true,
  },
  {
    id: "vihor",
    title: "Вихор",
    kind: "Mini App для Telegram",
    categories: ["Bots"],
    description: "Запись в барбершоп: клиент выбирает стрижку, и волосы у героя срезаются на глазах. Запись сразу прилетает в расписание, где её можно перетащить.",
    stack: ["TypeScript", "Preact", "Telegram Mini Apps"],
    url: `${SITE}/zapis`,
    secondary: { label: "Открыть в Telegram", url: "https://t.me/vihor_zapis_bot?startapp" },
    shot: "vihor",
    bg: "#ff8dbb",
    fg: "#131c84",
    concept: true,
  },
  {
    id: "kompot",
    title: "Компот",
    kind: "CRM для фрилансера",
    categories: ["SaaS"],
    description: "Деньги месяца видно в банке: каждая сделка плавает фруктом, а когда клиент платит, фрукт растворяется и уровень поднимается. Рядом доска сделок, клиенты, счета и напоминания.",
    stack: ["TypeScript", "Preact", "Canvas"],
    url: `${SITE}/kompot`,
    shot: "kompot",
    bg: "#c21a55",
    fg: "#f7fbe0",
    concept: true,
  },
  {
    id: "vanta-athletics",
    title: "Vanta Athletics",
    kind: "Сайт фитнес-клуба",
    categories: ["Web"],
    description: "Сайт фитнес-клуба: программы на весь экран, тренеры, членство и запись.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    url: "https://vanta-athletics-six.vercel.app",
    shot: "vanta",
    bg: "#21352a",
    fg: "#e8efe6",
  },
  {
    id: "aurelia-residences",
    title: "Aurelia Residences",
    kind: "Сайт жилого комплекса",
    categories: ["Web"],
    description: "Прокрутка ведёт с улицы через фасад прямо в квартиру. Дальше вид из окна днём и ночью, выбор квартир и заявка на показ.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    url: "https://aurelia-residences-iota.vercel.app/",
    shot: "aurelia",
    bg: "#bba78f",
    fg: "#1d1812",
  },
  {
    id: "nexora",
    title: "Nexora",
    kind: "SaaS-платформа",
    categories: ["SaaS", "AI"],
    description: "Рабочее пространство для команд: задачи, проекты, аналитика, AI-помощник и автоматизация.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Motion"],
    url: "https://nexora-lilac-iota.vercel.app/",
    shot: "nexora",
    bg: "#4338e0",
    fg: "#ffffff",
  },
  {
    id: "veritas-law",
    title: "Veritas Law",
    kind: "Сайт юридической компании",
    categories: ["Web"],
    description: "Посетитель читает договор, а рискованные пункты отмечаются сами. Дальше практики, команда и кейсы.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://veritas-law-kappa.vercel.app/",
    shot: "veritas",
    bg: "#5a3f2b",
    fg: "#f7ebde",
  },
  {
    id: "ardea-objects",
    title: "Ardea Objects",
    kind: "Интернет-магазин",
    categories: ["Web"],
    description: "Магазин предметов интерьера: каталог, поиск, корзина и тёмная комната, где можно включить лампу.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://ardea-objects.vercel.app/",
    shot: "ardea",
    bg: "#86aaad",
    fg: "#0e1a1b",
  },
  {
    id: "atelier-nord",
    title: "Atelier Nord",
    kind: "Сайт архитектурного бюро",
    categories: ["Web"],
    description: "Проекты, услуги и журнал бюро. Собран на WordPress, поэтому тексты и работы можно менять самостоятельно.",
    stack: ["WordPress"],
    url: "https://ateliernord.byethost15.com/",
    shot: "atelier",
    bg: "#1f4257",
    fg: "#e6f0f5",
  },
  {
    id: "nexa-flow",
    title: "Nexa Flow",
    kind: "AI-сервис",
    categories: ["AI", "SaaS"],
    description: "Сервис для работы с AI-контентом. Облако частиц на сайте превращается из файла в картинку, текст и сценарий.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://nexa-flow-amber.vercel.app/",
    shot: "flow",
    bg: "#10204a",
    fg: "#dfe9ff",
  },
  {
    id: "nexa-ai",
    title: "Nexa AI",
    kind: "Лендинг AI-продукта",
    categories: ["AI", "Web"],
    description: "Разбросанные сообщения команды при прокрутке сами складываются в план. Собран во Framer.",
    stack: ["Framer"],
    url: "https://heavenly-project-184875.framer.app/",
    shot: "nexa",
    bg: "#a9c6ff",
    fg: "#0c1534",
    concept: true,
  },
  {
    id: "wedding-invitation",
    title: "Свадебное приглашение",
    kind: "Сайт-приглашение",
    categories: ["Web"],
    description: "Гость ломает сургучную печать и достаёт приглашение из конверта. Внутри программа дня, место и ответ на приглашение.",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://wedding-invitation-demo-three.vercel.app/",
    shot: "wedding",
    bg: "#e3cfa6",
    fg: "#33280f",
  },
];
