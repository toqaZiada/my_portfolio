import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { cn } from "@/lib/cn";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Section({ id, eyebrow, title, intro, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("relative py-16 sm:py-24", className)}>
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-aqua-300/80">
            <span className="h-px w-8 bg-gradient-to-r from-iris-400 to-aqua-400" aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {intro ? <p className="mt-4 text-base leading-relaxed text-zinc-400">{intro}</p> : null}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
