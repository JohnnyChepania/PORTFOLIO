import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта, Вихор, Компот, Почём, Домовой и Полкан — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis", "kompot", "pochem", "domovoy", "polkan"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
