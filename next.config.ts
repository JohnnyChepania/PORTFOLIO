import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта, Вихор, Компот, Почём, Домовой, Полкан и Самобранка — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis", "kompot", "pochem", "domovoy", "polkan", "samobranka"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
