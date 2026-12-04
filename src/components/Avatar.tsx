import Image from "next/image";
import { GraduationCap, Sparkles } from "lucide-react";
import { profile } from "@/data/portfolio";

const profilePhoto = "/902019042_2529391654221221_2989910369786204843_n.jpeg";

export default function Avatar() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[360px]">
      <div aria-hidden="true" className="absolute -inset-[2px] animate-spin-slow rounded-[2.2rem] bg-[conic-gradient(from_0deg,#8b5cf6,#22d3ee,transparent_40%,transparent_60%,#8b5cf6)] opacity-70 blur-[2px]" />
      <div aria-hidden="true" className="absolute -inset-8 rounded-full bg-iris-500/20 blur-3xl" />
      <div className="relative h-full w-full overflow-hidden rounded-[2.1rem] bg-ink-900 ring-1 ring-white/10">
        <Image
          src={profile.image || profilePhoto}
          alt={`Portrait of ${profile.name}`}
          fill
          priority
          sizes="(max-width: 1024px) 340px, 360px"
          className="object-cover"
        />
      </div>
      <div className="glass absolute -left-4 top-8 flex animate-float items-center gap-2 rounded-xl px-3 py-2 text-xs text-zinc-200 shadow-xl sm:-left-8">
        <GraduationCap className="h-4 w-4 text-aqua-300" aria-hidden="true" />
        Zewail City · CSAI
      </div>
      <div className="glass absolute -right-3 bottom-16 flex animate-float items-center gap-2 rounded-xl px-3 py-2 text-xs text-zinc-200 shadow-xl [animation-delay:-3.5s] sm:-right-6">
        <Sparkles className="h-4 w-4 text-iris-300" aria-hidden="true" />
        ML · DL · XAI · Big Data
      </div>
    </div>
  );
}
