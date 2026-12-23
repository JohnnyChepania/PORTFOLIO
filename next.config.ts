import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Пневмопочта — отдельный готовый сайт, его файлы лежат в public/zayavki
  rewrites: async () => [{ source: "/zayavki", destination: "/zayavki/index.html" }],
};

export default nextConfig;
