"use client";

import { ArrowUpRight, Globe, Users } from "lucide-react";
import { Github } from "../ui/BrandIcons";
import type { Project } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";

interface Props {
  project: Project;
  onOpen: (slug: string) => void;
}

export default function ProjectCard({ project, onOpen }: Props) {
  const shownTech = project.tech.slice(0, 4);
  const extra = project.tech.length - shownTech.length;
  const headline = project.metrics?.[0];

  return (
    <article className="card-glow group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/70 transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:shadow-[0_30px_60px_-30px_rgba(139,92,246,0.45)]">
      <ProjectVisual kind={project.visual} className="h-44 transition-transform duration-500 group-hover:scale-[1.03]" />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-aqua-300/80">
          <span>{project.categories.join(" · ")}</span>
          {project.date ? <span className="text-zinc-500">{project.date}</span> : null}
        </div>

        <h3 className="font-display text-xl font-semibold leading-snug text-white">
          {/* The whole card opens the details via this stretched button */}
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="text-left after:absolute after:inset-0 after:z-0 after:content-[''] focus-visible:outline-none"
            aria-haspopup="dialog"
          >
            {project.title}
          </button>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>

        {headline ? (
          <div className="mt-4 inline-flex w-fit items-baseline gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2">
            <span className="font-display text-lg font-semibold text-white">{headline.value}</span>
            <span className="text-xs text-zinc-400">{headline.label}</span>
          </div>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {shownTech.map((t) => (
            <li key={t} className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-zinc-300">
              {t}
            </li>
          ))}
          {extra > 0 ? <li className="rounded-md px-2 py-1 font-mono text-[11px] text-zinc-500">+{extra}</li> : null}
        </ul>

        <div className="relative z-10 mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={() => onOpen(project.slug)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 transition hover:text-aqua-300"
            aria-label={`View details: ${project.title}`}
          >
            View details
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-1.5">
            {project.team ? (
              <span className="mr-1 inline-flex items-center gap-1 text-xs text-zinc-500" title={project.team}>
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only">{project.team}</span>
              </span>
            ) : null}
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo of ${project.title}`}
                title="Live demo"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-zinc-300 transition hover:border-aqua-400/50 hover:text-aqua-300"
              >
                <Globe className="h-4 w-4" />
              </a>
            ) : null}
            {project.repo ? (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source code of ${project.title} on GitHub`}
                title="Source code"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-zinc-300 transition hover:border-white/30 hover:text-white"
              >
                <Github className="h-4 w-4" />
              </a>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-600">Repo coming soon</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
