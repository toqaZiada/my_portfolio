"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Github } from "./ui/BrandIcons";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import ProjectCard from "./projects/ProjectCard";
import ProjectModal from "./projects/ProjectModal";
import { CATEGORIES, projects, type ProjectCategory } from "@/data/projects";
import { profile } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Filter = "All" | ProjectCategory;
const HASH_PREFIX = "#project-";

export default function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [showAll, setShowAll] = useState(false);
  const [openSlug, setOpenSlug] = useState<string | null>(null);

  // Only show categories that actually have projects.
  const filters = useMemo<{ name: Filter; count: number }[]>(() => {
    const used = CATEGORIES.map((c) => ({ name: c as Filter, count: projects.filter((p) => p.categories.includes(c)).length }));
    return [{ name: "All" as Filter, count: projects.length }, ...used.filter((f) => f.count > 0)];
  }, []);

  const visible = useMemo(() => {
    if (filter !== "All") return projects.filter((p) => p.categories.includes(filter));
    return showAll ? projects : projects.filter((p) => p.featured);
  }, [filter, showAll]);

  const hiddenCount = projects.length - projects.filter((p) => p.featured).length;
  const openProject = projects.find((p) => p.slug === openSlug) ?? null;

  // Deep links: /#project-<slug> opens that project's details.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash;
      if (h.startsWith(HASH_PREFIX)) {
        const slug = h.slice(HASH_PREFIX.length);
        if (projects.some((p) => p.slug === slug)) setOpenSlug(slug);
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const open = useCallback((slug: string) => {
    setOpenSlug(slug);
    window.history.replaceState(null, "", `${HASH_PREFIX}${slug}`);
  }, []);

  const close = useCallback(() => {
    setOpenSlug(null);
    window.history.replaceState(null, "", "#projects");
  }, []);

  return (
    <Section
      id="projects"
      eyebrow="Featured projects"
      title={<>Things I&apos;ve <span className="text-gradient">built</span></>}
      intro="Selected work from my GitHub. Every description and number comes from the project's code, notebooks or report. Open a card for the full breakdown."
    >
      <Reveal>
        <div role="toolbar" aria-label="Filter projects by category" className="no-scrollbar -mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {filters.map((f) => {
            const active = filter === f.name;
            return (
              <button
                key={f.name}
                type="button"
                onClick={() => setFilter(f.name)}
                aria-pressed={active}
                className={cn(
                  "relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm transition-colors",
                  active ? "text-ink-950" : "text-zinc-400 ring-1 ring-white/10 hover:text-white hover:ring-white/25",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-white"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">
                  {f.name}
                  <span className={cn("ml-1.5 font-mono text-[11px]", active ? "text-ink-950/60" : "text-zinc-600")}>{f.count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      <motion.ul layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard project={p} onOpen={open} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        {filter === "All" && hiddenCount > 0 ? (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/5"
          >
            {showAll ? "Show featured only" : `Show ${hiddenCount} more projects`}
            <ChevronDown className={cn("h-4 w-4 transition-transform", showAll && "rotate-180")} aria-hidden="true" />
          </button>
        ) : null}
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium text-zinc-400 transition hover:text-white"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          All repositories on GitHub
        </a>
      </div>

      <AnimatePresence>
        {openProject ? <ProjectModal key={openProject.slug} project={openProject} onClose={close} /> : null}
      </AnimatePresence>
    </Section>
  );
}
