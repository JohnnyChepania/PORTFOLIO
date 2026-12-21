import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

export function WorkTiles({ title, items }: { title: string; items: Project[] }) {
  return (
    <section className="wrap tiles" aria-labelledby="tiles-heading">
      <h2 id="tiles-heading">{title}</h2>
      <ul>
        {items.map((project) => (
          <li key={project.id}>
            <Link href={`/raboty/${project.id}`} style={{ background: project.bg, color: project.fg }}>
              <span className="tile-shot"><Image src={`/work/${project.shot}-cover.webp`} alt={`${project.kind} ${project.title}`} fill sizes="(max-width: 899px) 92vw, 32vw" /></span>
              <strong>{project.title}</strong>
              <span>{project.kind}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
