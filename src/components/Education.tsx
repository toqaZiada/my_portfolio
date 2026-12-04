import { ArrowUpRight, Calendar, GraduationCap, MapPin } from "lucide-react";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import Tag from "./ui/Tag";
import PlaceholderNote from "./ui/PlaceholderNote";
import { education, SHOW_PLACEHOLDERS } from "@/data/portfolio";

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I'm learning">
      <div className="grid gap-5">
        {education.map((e) => (
          <Reveal key={e.school}>
            <article className="card-glow relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 sm:p-8">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-aqua-500/10 blur-3xl" />
              <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-iris-500/30 to-aqua-500/20 text-white ring-1 ring-white/15">
                  <GraduationCap className="h-7 w-7" aria-hidden="true" />
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                        <a href={e.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 hover:text-aqua-300">
                          {e.school}
                          <ArrowUpRight className="h-4 w-4 opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                        </a>
                      </h3>
                      <p className="mt-1 text-zinc-300">{e.faculty}</p>
                      <p className="mt-1 font-medium text-aqua-300">{e.degree}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" aria-hidden="true" /> {e.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4" aria-hidden="true" /> {e.location}
                    </span>
                    {e.gpa ? <span>GPA: {e.gpa}</span> : null}
                  </div>
                  <div className="mt-6">
                    <p className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-500">Relevant coursework</p>
                    <div className="flex flex-wrap items-center gap-2">
                      {e.coursework.map((c) => (
                        <Tag key={c}>{c}</Tag>
                      ))}
                      {SHOW_PLACEHOLDERS && <PlaceholderNote />}
                    </div>
                    {SHOW_PLACEHOLDERS && (
                      <p className="mt-2 text-xs text-zinc-500">
                        {e.courseworkNote}
                        {!e.gpa && " You can also add your GPA."}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
