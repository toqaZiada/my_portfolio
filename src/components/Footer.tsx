import { ArrowUp, Mail } from "lucide-react";
import { Github, Linkedin } from "./ui/BrandIcons";
import { navLinks, profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-zinc-500">{profile.role} · Zewail City, CSAI</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-xl text-zinc-400 ring-1 ring-white/10 transition hover:text-white">
            <Github className="h-4 w-4" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-xl text-zinc-400 ring-1 ring-white/10 transition hover:text-white">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-xl text-zinc-400 ring-1 ring-white/10 transition hover:text-white">
            <Mail className="h-4 w-4" />
          </a>
          <a href="#top" aria-label="Back to top" className="ml-2 grid h-10 w-10 place-items-center rounded-xl bg-white/[0.06] text-zinc-200 ring-1 ring-white/10 transition hover:bg-white/10">
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
      <p className="pb-8 text-center font-mono text-xs text-zinc-600">
        © {year} {profile.name}. Built with Next.js, Tailwind CSS & Framer Motion.
      </p>
    </footer>
  );
}
