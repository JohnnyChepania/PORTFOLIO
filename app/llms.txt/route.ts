import { cases } from "@/data/cases";
import { projects } from "@/data/projects";
import { homeFaq, services } from "@/data/services";
import { SITE, TELEGRAM } from "@/lib/site";

export const dynamic = "force-static";

const body = `# Валера Масюта (Valera Masiuta)

> Веб-разработчик и дизайнер. Делает сайты под ключ, интернет-магазины, веб-сервисы, Telegram-ботов и AI-автоматизацию. Связь: ${TELEGRAM}

## Услуги

${services.map((item) => `- [${item.h1}](${SITE}/uslugi/${item.slug}): ${item.description}`).join("\n")}

## Работы

${projects.map((project) => `- [${cases[project.id].title}](${SITE}/raboty/${project.id}): ${cases[project.id].lead} Сайт: ${project.url}`).join("\n")}

## Вопросы и ответы

${homeFaq.map(([question, answer]) => `### ${question}\n${answer}`).join("\n\n")}
`;

export function GET() {
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
