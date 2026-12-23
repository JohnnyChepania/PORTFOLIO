import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта, Вихор, Компот, Почём и Домовой — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis", "kompot", "pochem", "domovoy"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
