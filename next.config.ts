import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта, Вихор и Компот — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis", "kompot"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
