"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check, Database, ExternalLink, FileText, Globe, Lightbulb, Target, User, Users, X } from "lucide-react";
import { Github } from "../ui/BrandIcons";
import type { Project } from "@/data/projects";
import ProjectVisual from "./ProjectVisual";

interface Props {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll, focus the dialog, close on Escape, keep Tab inside.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-dialog-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-ink-900 shadow-2xl sm:rounded-3xl"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full bg-ink-950/70 text-zinc-300 ring-1 ring-white/15 backdrop-blur transition hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto overscroll-contain">
          <ProjectVisual kind={project.visual} large className="h-48 sm:h-56" />

          <div className="px-6 pb-8 pt-2 sm:px-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-aqua-300/80">
              {project.categories.join(" · ")}
              {project.date ? <span className="text-zinc-500"> · {project.date}</span> : null}
            </p>
            <h2 id="project-dialog-title" className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
              {project.title}
            </h2>
            <p className="mt-3 leading-relaxed text-zinc-300">{project.summary}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.repo ? (
                <LinkButton href={project.repo} icon={<Github className="h-4 w-4" />} primary>
                  Source code
                </LinkButton>
              ) : (
                <span className="inline-flex items-center rounded-xl border border-dashed border-white/15 px-4 py-2 text-sm text-zinc-500">
                  Repository coming soon
                </span>
              )}
              {project.demo ? (
                <LinkButton href={project.demo} icon={<Globe className="h-4 w-4" />}>
                  Live demo
                </LinkButton>
              ) : null}
              {project.extraLinks?.map((l) => (
                <LinkButton key={l.href} href={l.href} icon={<FileText className="h-4 w-4" />}>
                  {l.label}
                </LinkButton>
              ))}
            </div>

            {project.metrics && project.metrics.length > 0 ? (
              <div className="mt-8">
                <SubHeading>Results</SubHeading>
                <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse justify-end rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <dt className="mt-1 text-xs leading-snug text-zinc-400">
                        {m.label}
                        {m.note ? <span className="text-zinc-500"> · {m.note}</span> : null}
                      </dt>
                      <dd className="font-display text-xl font-semibold text-white">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            {project.resultsNote ? <p className="mt-3 text-sm text-zinc-500">{project.resultsNote}</p> : null}

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <InfoBlock icon={<Target className="h-4 w-4" />} title="Problem">
                {project.problem}
              </InfoBlock>
              <InfoBlock icon={project.team ? <Users className="h-4 w-4" /> : <User className="h-4 w-4" />} title={project.team ? `My role · ${project.team}` : "My role"}>
                {project.contribution}
              </InfoBlock>
              {project.dataset ? (
                <InfoBlock icon={<Database className="h-4 w-4" />} title="Dataset">
                  {project.dataset}
                </InfoBlock>
              ) : null}
            </div>

            <div className="mt-8">
              <SubHeading>Key features</SubHeading>
              <ul className="space-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-aqua-400" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {project.insights && project.insights.length > 0 ? (
              <div className="mt-8">
                <SubHeading>Insights</SubHeading>
                <ul className="space-y-2.5">
                  {project.insights.map((f) => (
                    <li key={f} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-ember-400" aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-8">
              <SubHeading>Tech stack</SubHeading>
              <ul className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-xs text-zinc-200">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">{children}</h3>;
}

function InfoBlock({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-white">
        <span className="text-iris-300" aria-hidden="true">{icon}</span>
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-zinc-400">{children}</p>
    </div>
  );
}

function LinkButton({
  href,
  icon,
  children,
  primary = false,
}: {
  href: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={
        primary
          ? "inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-zinc-200"
          : "inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-zinc-200 transition hover:border-white/30 hover:bg-white/5"
      }
    >
      {icon}
      {children}
      <ExternalLink className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
    </a>
  );
}
