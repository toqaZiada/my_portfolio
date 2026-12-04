import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import { profile, SHOW_PLACEHOLDERS } from "@/data/portfolio";

/**
 * Profile picture with a glowing frame.
 * Shows a monogram until you set `profile.image` in src/data/portfolio.ts.
 */
export default function Avatar() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[360px]">
      {/* rotating glow ring */}
      <div
        aria-hidden="true"
        className="absolute -inset-[2px] animate-spin-slow rounded-[2.2rem] bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,transparent_40%,transparent_60%,#8b5cf6)] opacity-70 blur-[2px]"
      />
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-iris-500/20 blur-3xl" />

      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-ink-900 ring-1 ring-white/10">
        {profile.image ? (
          <Image
            src={profile.image}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(max-width: 1024px) 340px, 360px"
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label="Profile photo placeholder"
            className="relative grid h-full w-full place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(139,92,246,0.35),transparent_55%),radial-gradient(circle_at_80%_90%,rgba(34,211,238,0.25),transparent_50%)]"
          >
            <div className="absolute inset-0 bg-dots opacity-40 mask-radial" />
            <span className="relative font-display text-[7rem] font-bold leading-none tracking-tighter text-gradient">
              {profile.initials}
            </span>
            {SHOW_PLACEHOLDERS && (
            <span className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-dashed border-white/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              Add your photo
            </span>
            )}
          </div>
        )}
      </div>

      <div className="glass absolute -left-4 top-8 flex animate-float items-center gap-2 rounded-xl px-3 py-2 text-xs text-zinc-200 shadow-xl sm:-left-8">
        <GraduationCap className="h-4 w-4 text-aqua-300" aria-hidden="true" />
        Zewail City · CSAI
      </div>
      <div
        className="glass absolute -right-3 flex animate-float items-center gap-2 rounded-xl px-3 py-2 text-xs text-zinc-200 shadow-xl [animation-delay:-3.5s] sm:-right-6 bottom-16"
      >
        <Sparkles className="h-4 w-4 text-iris-300" aria-hidden="true" />
        ML · DL · XAI · Big Data
      </div>
    </div>
  );
}
