"use client";
import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/lib/portfolio";

const FILTERS = [
  ["all", "All projects"],
  ["web", "Web development"],
  ["ai", "AI & experiments"],
];

export default function ProjectGallery({ filters = false }: { filters?: boolean }) {
  const [filter, setFilter] = useState("all");
  const projects = PROJECTS.filter((p) => filter === "all" || p.category === filter);
  return (
    <>
      {filters && (
        <div className="project-filters" role="group" aria-label="Filter projects">
          {FILTERS.map(([id, label]) => (
            <button key={id} onClick={() => setFilter(id)} aria-pressed={filter === id}>
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="project-list" aria-live="polite">
        {projects.map((project) => (
          <article className="project" key={project.name}>
            <div className="project-media">
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                sizes="(max-width: 900px) 92vw, 680px"
              />
            </div>
            <div className="project-body">
              <p className="project-meta">
                {project.category === "ai" ? "AI & creative tools" : "Full-stack web app"} ·{" "}
                {project.year}
              </p>
              <h3>
                <a className="project-link" href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.name}
                  <ArrowUpRight size={24} aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </h3>
              <p>{project.desc}</p>
              <ul className="tags" aria-label="Built with">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
