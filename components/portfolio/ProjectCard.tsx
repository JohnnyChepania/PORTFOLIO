"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useState } from "react";
import { Project } from "@/data/projects";

export function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  const [warm, setWarm] = useState(false); // длинный скриншот грузим только по наведению
  const [ready, setReady] = useState(false);

  return (
    <article
      id={project.id}
      className={`work ${wide ? "work-wide" : ""}`}
      style={{ "--bg": project.bg, "--fg": project.fg } as React.CSSProperties}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setWarm(true); }}
    >
      <div className="work-text">
        <p className="work-kind">{project.kind}{project.concept ? ", концепт" : ""}</p>
        <h3><Link href={`/raboty/${project.id}`}>{project.title}</Link></h3>
        <p className="work-about">{project.description}</p>
        {project.facts && (
          <div className="work-facts">
            <dl>
              {project.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
            </dl>
            {project.factsNote && <p>{project.factsNote}</p>}
          </div>
        )}
        <p className="work-stack">{project.stack.join(", ")}</p>
        <div className="work-links">
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="work-open" aria-label={`Открыть сайт ${project.title}`}>
            Открыть сайт <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
          </a>
          {project.secondary && <a href={project.secondary.url} target="_blank" rel="noopener noreferrer" className="work-second">{project.secondary.label}</a>}
          {!project.secondary && <Link href={`/raboty/${project.id}`} className="work-second" aria-label={`Подробнее о работе ${project.title}`}>Подробнее</Link>}
        </div>
      </div>

      <div className="work-media">
        <div className={`screen ${ready ? "screen-ready" : ""}`}>
          <Image src={`/work/${project.shot}-cover.webp`} alt={`${project.kind} ${project.title}, главная страница`} fill sizes={wide ? "(max-width: 899px) 92vw, 60vw" : "(max-width: 899px) 92vw, 46vw"} />
          {/* eslint-disable-next-line @next/next/no-img-element -- высота заранее не известна, оптимизатор здесь не нужен */}
          {warm && <img className="screen-long" src={`/work/${project.shot}-page.webp`} alt="" onLoad={() => setReady(true)} />}
        </div>
        <div className="phone">
          <Image src={`/work/${project.shot}-phone.webp`} alt={`${project.kind} ${project.title} на телефоне`} fill sizes="(max-width: 899px) 24vw, 14vw" />
        </div>
      </div>
    </article>
  );
}
