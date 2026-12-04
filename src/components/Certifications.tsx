import { ArrowUpRight, Award, BookOpen, Trophy, Star, type LucideIcon } from "lucide-react";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import PlaceholderNote from "./ui/PlaceholderNote";
import { certifications, SHOW_PLACEHOLDERS, type CertItem } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const kindIcon: Record<CertItem["kind"], LucideIcon> = {
  certificate: Award,
  course: BookOpen,
  competition: Trophy,
  achievement: Star,
};

export default function Certifications() {
  const items = certifications.filter((c) => SHOW_PLACEHOLDERS || !c.placeholder);
  return (
    <Section id="certifications" eyebrow="Certifications & achievements" title="Recognition & learning">
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((c, i) => {
          const Icon = kindIcon[c.kind];
          const body = (
            <div
              className={cn(
                "flex h-full gap-4 rounded-2xl p-5 transition-colors",
                c.placeholder
                  ? "border border-dashed border-white/15"
                  : "card-glow border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.04]",
              )}
            >
              <span
                className={cn(
                  "grid h-11 w-11 shrink-0 place-items-center rounded-xl ring-1",
                  c.placeholder ? "text-zinc-500 ring-white/10" : "bg-gradient-to-br from-ember-400/25 to-iris-500/15 text-ember-400 ring-white/10",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className={cn("font-display font-semibold", c.placeholder ? "text-zinc-400" : "text-white")}>{c.title}</h3>
                  {c.href ? <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" /> : null}
                </div>
                <p className="mt-0.5 text-sm text-zinc-400">{c.issuer}</p>
                <p className="mt-2 font-mono text-xs text-zinc-500">
                  {c.date}
                  {c.detail ? ` · ${c.detail}` : ""}
                </p>
                {c.placeholder ? (
                  <div className="mt-3">
                    <PlaceholderNote />
                  </div>
                ) : null}
              </div>
            </div>
          );
          return (
            <Reveal key={`${c.title}-${i}`} delay={0.05 * (i % 2)}>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="block h-full">
                  {body}
                </a>
              ) : (
                body
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
