import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта, Вихор, Компот, Почём, Домовой, Полкан, Самобранка и Гусь — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis", "kompot", "pochem", "domovoy", "polkan", "samobranka", "gus"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
