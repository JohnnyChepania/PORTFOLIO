import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта и Вихор — отдельные готовые сайты, их файлы лежат в public
  rewrites: async () => ["zayavki", "zapis"].map((name) => ({ source: `/${name}`, destination: `/${name}/index.html` })),
};

export default nextConfig;
