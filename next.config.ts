import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта, Вихор, Компот и Почём — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis", "kompot", "pochem"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
