import { projects } from "@/data/projects";

const body = `# Valera Masiuta

Valera Masiuta creates websites and digital products focused on Web Development, UI/UX, AI, Telegram Bots, and Automation.

## Portfolio

This site is a portfolio of real projects. Published projects:

${projects.map((project) => `- ${project.title}: ${project.description} ${project.url}${project.secondary ? ` (${project.secondary.url})` : ""}`).join("\n")}

## Contact

Contact Valera Masiuta on Telegram: https://t.me/valery_masiuta
`;

export function GET() {
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
