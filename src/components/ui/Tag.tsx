import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export default function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] leading-none text-zinc-300",
        className,
      )}
    >
      {children}
    </span>
  );
}
