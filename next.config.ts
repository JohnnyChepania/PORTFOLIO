import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Работы-концепты (адреса остались от старых названий) — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis", "kompot", "pochem", "domovoy", "polkan", "samobranka", "gus", "periskop", "homyak", "muravi", "lesopilka"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
