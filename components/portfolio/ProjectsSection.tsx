"use client";

import { useState } from "react";
import { projects, ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/portfolio/ProjectCard";

type Filter = "all" | ProjectCategory;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "Web", label: "Сайты" },
  { value: "SaaS", label: "SaaS" },
  { value: "AI", label: "AI" },
  { value: "Bots", label: "Telegram" },
  { value: "Automation", label: "Автоматизация" },
];

const pick = (filter: Filter) => filter === "all" ? projects : projects.filter((project) => project.categories.includes(filter));

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = pick(filter);

  return (
    <section id="projects" className="wrap works" aria-labelledby="projects-heading">
      <div className="works-head">
        <h2 id="projects-heading">Работы</h2>
        <div className="filters" role="group" aria-label="Фильтр работ">
          {filters.map((item) => (
            <button key={item.value} type="button" aria-pressed={filter === item.value} onClick={() => setFilter(item.value)}>
              {item.label} <span>{pick(item.value).length}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="works-grid">
        {/* Ритм: одна широкая, две обычные. Одиночка в конце тоже становится широкой */}
        {visible.map((project, index) => (
          <ProjectCard key={project.id} project={project} wide={index % 3 === 0 || (index % 3 === 1 && index === visible.length - 1)} />
        ))}
      </div>
    </section>
  );
}
