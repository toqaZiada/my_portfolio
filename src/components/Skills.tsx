import { ChartColumn, Brain, CodeXml, Database, Eye, MessageSquareText, Wrench, type LucideIcon } from "lucide-react";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import { languages, skillGroups, softSkills, type SkillGroup } from "@/data/portfolio";

const iconMap: Record<SkillGroup["icon"], LucideIcon> = {
  code: CodeXml,
  brain: Brain,
  message: MessageSquareText,
  eye: Eye,
  chart: ChartColumn,
  database: Database,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical skills"
      title="Tools I build with"
      intro="Everything listed here is backed by a project on my GitHub or in my CV."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = iconMap[group.icon];
          return (
            <Reveal key={group.title} delay={0.05 * (i % 3)} className={i === 1 ? "lg:row-span-2" : undefined}>
              <div className="card-glow group h-full rounded-2xl border border-white/[0.08] bg-ink-900/60 p-5 transition-colors hover:bg-ink-850">
                <div className="mb-4 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.05] text-aqua-300 ring-1 ring-white/10 transition group-hover:text-iris-300">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[0.95rem] font-semibold text-white">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-[13px] text-zinc-300 transition hover:border-aqua-400/40 hover:text-white"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.015] p-5 text-sm sm:flex-row sm:items-center sm:gap-8">
        <p className="text-zinc-400">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Soft skills</span>
          {softSkills.join(" · ")}
        </p>
        <p className="text-zinc-400">
          <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Languages</span>
          {languages.join(" · ")}
        </p>
      </Reveal>
    </Section>
  );
}
