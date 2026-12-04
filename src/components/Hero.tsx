"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { Github, Linkedin } from "./ui/BrandIcons";
import { highlights, profile } from "@/data/portfolio";
import Avatar from "./Avatar";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22, filter: "blur(8px)" },
          animate: { opacity: 1, y: 0, filter: "blur(0px)" },
          transition: { duration: 0.75, delay, ease },
        };

  const [first, ...rest] = profile.name.split(" ");

  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-10">
        <div>
          <motion.div {...rise(0)} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2 pr-4 text-xs text-zinc-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.status}
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="font-display text-[2.6rem] font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            {first} <span className="text-gradient">{rest.join(" ")}</span>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-zinc-400 sm:text-base">
            <span className="text-aqua-300">{profile.role}</span>
            <span className="text-zinc-600" aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              {profile.location}
            </span>
          </motion.p>

          <motion.p {...rise(0.24)} className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
            {profile.intro}
          </motion.p>

          <motion.ul {...rise(0.3)} aria-label="Interests" className="mt-6 flex max-w-xl flex-wrap gap-2">
            {profile.interests.map((i) => (
              <li key={i} className="rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1 text-xs text-zinc-400">
                {i}
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.38)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-iris-500 to-aqua-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_10px_40px_-10px_rgba(139,92,246,0.7)] transition hover:brightness-110"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:border-white/30 hover:bg-white/[0.07]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-zinc-300 transition hover:text-white"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </motion.div>

          <motion.div {...rise(0.46)} className="mt-8 flex items-center gap-2">
            <SocialLink href={profile.github} label="GitHub profile">
              <Github className="h-5 w-5" />
            </SocialLink>
            <SocialLink href={profile.linkedin} label="LinkedIn profile">
              <Linkedin className="h-5 w-5" />
            </SocialLink>
            <SocialLink href={`mailto:${profile.email}`} label={`Email ${profile.email}`}>
              <Mail className="h-5 w-5" />
            </SocialLink>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.94 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="mx-auto w-full max-w-[340px] lg:max-w-none"
        >
          <Avatar />
        </motion.div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-6xl px-5 sm:mt-20 sm:px-8">
        <motion.dl
          {...rise(0.55)}
          className="grid divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.02] sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {highlights.map((h) => (
            <div key={h.label} className="px-6 py-5">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-display text-3xl font-semibold text-white">{h.value}</dd>
              <dd className="mt-1 text-sm text-zinc-400">{h.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:-translate-y-0.5 hover:border-white/25 hover:text-white"
    >
      {children}
    </a>
  );
}
