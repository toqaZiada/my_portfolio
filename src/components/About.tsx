import { Brain, Database, Eye } from "lucide-react";
import Section from "./ui/Section";
import Reveal from "./ui/Reveal";
import { about } from "@/data/portfolio";

const icons = [Brain, Eye, Database];

export default function About() {
  return (
    <Section id="about" eyebrow="About me" title={<>Turning data into <span className="text-gradient">working AI</span></>}>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-zinc-300">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </Reveal>
        <div className="grid gap-4">
          {about.focus.map((f, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={f.title} delay={0.08 * i}>
                <div className="card-glow flex gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-colors hover:bg-white/[0.04]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-iris-500/25 to-aqua-500/15 text-iris-300 ring-1 ring-white/10">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-white">{f.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-400">{f.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
