import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { SITE, UPDATED } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE, lastModified: UPDATED, images: projects.map((project) => `${SITE}/work/${project.shot}-cover.webp`) },
    ...services.map((item) => ({ url: `${SITE}/uslugi/${item.slug}`, lastModified: UPDATED })),
    ...projects.map((project) => ({ url: `${SITE}/raboty/${project.id}`, lastModified: UPDATED, images: [`${SITE}/work/${project.shot}-cover.webp`, `${SITE}/work/${project.shot}-phone.webp`] })),
  ];
}
