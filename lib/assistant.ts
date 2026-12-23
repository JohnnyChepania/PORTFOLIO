import { projects, Project, ProjectCategory } from "@/data/projects";

export type AssistantReply = { text: string; projects: Project[] };

// Порядок важен: «сайт для SaaS» должен находить SaaS, а не просто сайты.
const categoryKeywords: [ProjectCategory, RegExp][] = [
  ["Bots", /бот|telegram|телеграм|парсер|mini ?app|мини-?(апп|прилож)|запис/],
  ["Automation", /автоматиз|интеграц|заявк|рутин/],
  ["SaaS", /saas|саас|сервис|дашборд|dashboard|платформ|crm|црм|учет|учёт|аналитик|отчет|отчёт|график/],
  ["AI", /(^|[^a-z])ai([^a-z]|$)|(^|[^а-яё])ии([^а-яё]|$)|нейросет|искусственн/],
  ["Web", /сайт|лендинг|веб|web|магазин|страниц|приглашен/],
];

export function getAssistantReply(query: string): AssistantReply {
  const normalized = query.toLowerCase();
  const category = categoryKeywords.find(([, pattern]) => pattern.test(normalized))?.[0];

  if (category) {
    return {
      text: "Вот похожие работы. Их можно открыть и посмотреть вживую.",
      projects: projects.filter((project) => project.categories.includes(category)).slice(0, 4),
    };
  }
  return {
    text: "Не нашёл точного совпадения. Напишите, что нужно: лендинг, магазин, сервис, бот, автоматизация. Или посмотрите эти работы.",
    projects: projects.slice(0, 3),
  };
}
