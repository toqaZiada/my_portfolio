import { Briefcase } from "lucide-react";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import PlaceholderNote from "./ui/PlaceholderNote";
import { experience, SHOW_PLACEHOLDERS } from "@/data/portfolio";
import { cn } from "@/lib/cn";

export default function Experience() {
  const items = experience.filter((e) => SHOW_PLACEHOLDERS || !e.placeholder);
  if (items.length === 0) return null;

  return (
    <Section id="experience" eyebrow="Experience" title="Training & practical experience">
      <ol className="relative ml-3 border-l border-white/10">
        {items.map((item, i) => (
          <li key={`${item.role}-${item.org}`} className="relative pb-10 pl-8 last:pb-0">
            <span
              aria-hidden="true"
              className={cn(
                "absolute -left-[9px] top-1.5 grid h-[17px] w-[17px] place-items-center rounded-full ring-4 ring-ink-950",
                item.placeholder ? "border border-dashed border-ember-400/60 bg-ink-900" : "bg-gradient-to-br from-iris-400 to-aqua-400",
              )}
            />
            <Reveal delay={0.05 * i}>
              <div
                className={cn(
                  "rounded-2xl p-5 sm:p-6",
                  item.placeholder
                    ? "border border-dashed border-white/15 bg-transparent"
                    : "card-glow border border-white/[0.08] bg-white/[0.02]",
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                  <div>
                    <h3 className={cn("font-display text-lg font-semibold", item.placeholder ? "text-zinc-400" : "text-white")}>
                      {item.role}
                    </h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-aqua-300/90">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {item.org}
                        </a>
                      ) : (
                        item.org
                      )}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 text-right">
                    <span className="font-mono text-xs text-zinc-400">{item.period}</span>
                    <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {item.type}
                    </span>
                  </div>
                </div>
                <ul className="mt-4 space-y-1.5">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-zinc-400">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                      {p}
                    </li>
                  ))}
                </ul>
                {item.placeholder ? (
                  <div className="mt-4">
                    <PlaceholderNote />
                  </div>
                ) : null}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
