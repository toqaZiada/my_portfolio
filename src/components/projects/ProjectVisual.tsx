import {
  Calendar,
  Eye,
  Search,
  ShieldCheck,
  Terminal,
  TrendingUp,
  ScanLine,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { VisualKind } from "@/data/projects";
import { cn } from "@/lib/cn";

interface Theme {
  icon: LucideIcon;
  from: string;
  to: string;
  label: string;
}

const themes: Record<VisualKind, Theme> = {
  spark: { icon: Zap, from: "#f59e0b", to: "#8b5cf6", label: "PySpark · 2.96M rows" },
  xray: { icon: ScanLine, from: "#22d3ee", to: "#3b82f6", label: "CNN · Transfer learning" },
  xai: { icon: Eye, from: "#a78bfa", to: "#ec4899", label: "SHAP · 10 models" },
  fraud: { icon: ShieldCheck, from: "#10b981", to: "#22d3ee", label: "Imbalanced learning" },
  sales: { icon: TrendingUp, from: "#8b5cf6", to: "#22d3ee", label: "Regression · Streamlit" },
  search: { icon: Search, from: "#f472b6", to: "#8b5cf6", label: "TF-IDF · BERT" },
  wordsearch: { icon: Terminal, from: "#64748b", to: "#22d3ee", label: "Algorithms" },
  desktop: { icon: Calendar, from: "#64748b", to: "#8b5cf6", label: ".NET · SQL" },
};

/**
 * Generated artwork for project cards: gradient, pattern and a motif
 * drawn from what the project actually does. No stock images needed.
 */
export default function ProjectVisual({ kind, className, large = false }: { kind: VisualKind; className?: string; large?: boolean }) {
  const t = themes[kind];
  const Icon = t.icon;
  return (
    <div
      aria-hidden="true"
      className={cn("relative isolate overflow-hidden bg-ink-900", className)}
      style={{
        backgroundImage: `radial-gradient(circle at 15% 15%, ${t.from}40, transparent 55%), radial-gradient(circle at 90% 100%, ${t.to}45, transparent 55%)`,
      }}
    >
      <div className="absolute inset-0 bg-dots opacity-50" />
      <Motif kind={kind} from={t.from} to={t.to} />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
      <div className="absolute left-4 top-4 flex items-center gap-2">
        <span
          className={cn(
            "grid place-items-center rounded-xl text-white ring-1 ring-white/20 backdrop-blur",
            large ? "h-12 w-12" : "h-10 w-10",
          )}
          style={{ background: `linear-gradient(135deg, ${t.from}cc, ${t.to}cc)` }}
        >
          <Icon className={large ? "h-6 w-6" : "h-5 w-5"} />
        </span>
      </div>
      <span className="absolute bottom-3 right-4 font-mono text-[10px] uppercase tracking-[0.18em] text-white/60">
        {t.label}
      </span>
    </div>
  );
}

function Motif({ kind, from, to }: { kind: VisualKind; from: string; to: string }) {
  const id = `g-${kind}`;
  const grad = (
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={from} />
        <stop offset="1" stopColor={to} />
      </linearGradient>
    </defs>
  );
  const common = "absolute inset-0 h-full w-full";

  switch (kind) {
    case "spark":
      // streams of data flowing through partitions
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {grad}
          {Array.from({ length: 7 }).map((_, i) => (
            <path
              key={i}
              d={`M -10 ${40 + i * 20} C 120 ${10 + i * 26}, 260 ${90 + i * 8}, 410 ${30 + i * 22}`}
              fill="none"
              stroke={`url(#${id})`}
              strokeOpacity={0.25 + i * 0.07}
              strokeWidth={1.4}
            />
          ))}
          {[60, 150, 240, 330].map((x) => (
            <rect key={x} x={x} y={60} width={34} height={80} rx={6} fill="none" stroke="white" strokeOpacity={0.15} />
          ))}
        </svg>
      );
    case "xray":
      // ribcage-like arcs + scan line
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {grad}
          {Array.from({ length: 6 }).map((_, i) => (
            <g key={i} stroke={`url(#${id})`} strokeOpacity={0.45} strokeWidth={2} fill="none">
              <path d={`M 196 ${45 + i * 22} C 160 ${40 + i * 22}, 130 ${55 + i * 24}, 118 ${78 + i * 22}`} />
              <path d={`M 204 ${45 + i * 22} C 240 ${40 + i * 22}, 270 ${55 + i * 24}, 282 ${78 + i * 22}`} />
            </g>
          ))}
          <line x1="200" y1="30" x2="200" y2="190" stroke="white" strokeOpacity={0.2} strokeWidth={3} />
          <rect x="60" y="96" width="280" height="2" fill={from} opacity={0.8} />
        </svg>
      );
    case "xai":
      // SHAP-style horizontal contribution bars
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {grad}
          <line x1="200" y1="30" x2="200" y2="180" stroke="white" strokeOpacity={0.2} />
          {[90, 60, -45, 38, -28, 20, -12].map((w, i) => (
            <rect
              key={i}
              x={w > 0 ? 200 : 200 + w}
              y={42 + i * 19}
              width={Math.abs(w)}
              height={11}
              rx={3}
              fill={w > 0 ? from : to}
              opacity={0.75 - i * 0.06}
            />
          ))}
        </svg>
      );
    case "fraud":
      // scatter of normal points with a few outliers ringed
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {grad}
          {Array.from({ length: 60 }).map((_, i) => {
            const x = 90 + ((i * 53) % 220);
            const y = 60 + ((i * 37) % 90);
            return <circle key={i} cx={x} cy={y} r={2.2} fill="white" opacity={0.25} />;
          })}
          {[
            [330, 50],
            [70, 160],
            [345, 150],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r={4} fill={from} />
              <circle cx={x} cy={y} r={12} fill="none" stroke={from} strokeOpacity={0.6} />
            </g>
          ))}
        </svg>
      );
    case "sales":
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {grad}
          {[50, 72, 64, 96, 88, 120, 132, 150].map((h, i) => (
            <rect key={i} x={70 + i * 34} y={180 - h} width={20} height={h} rx={4} fill={`url(#${id})`} opacity={0.35} />
          ))}
          <path d="M 80 140 L 114 118 L 148 126 L 182 94 L 216 102 L 250 70 L 284 58 L 318 40" fill="none" stroke="white" strokeOpacity={0.7} strokeWidth={2} />
        </svg>
      );
    case "search":
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {grad}
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={80} y={40 + i * 22} width={160 + ((i * 41) % 90)} height={8} rx={4} fill="white" opacity={i === 2 ? 0.55 : 0.14} />
          ))}
          <circle cx="300" cy="96" r="34" fill="none" stroke={`url(#${id})`} strokeWidth={5} />
          <line x1="324" y1="120" x2="350" y2="146" stroke={`url(#${id})`} strokeWidth={6} strokeLinecap="round" />
        </svg>
      );
    case "wordsearch":
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {Array.from({ length: 40 }).map((_, i) => (
            <text
              key={i}
              x={70 + (i % 10) * 28}
              y={60 + Math.floor(i / 10) * 30}
              fill="white"
              opacity={[12, 13, 14, 15].includes(i) ? 0.85 : 0.18}
              fontFamily="monospace"
              fontSize="16"
            >
              {"AIDATASCIENCEMODELVECTORTOKENSEARCHQUERY"[i]}
            </text>
          ))}
          <rect x="120" y="68" width="114" height="26" rx="13" fill="none" stroke={from} strokeOpacity={0.9} />
        </svg>
      );
    case "desktop":
    default:
      return (
        <svg className={common} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
          {grad}
          <rect x="110" y="40" width="180" height="120" rx="10" fill="none" stroke="white" strokeOpacity={0.25} />
          <rect x="110" y="40" width="180" height="18" rx="10" fill="white" opacity={0.08} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={124} y={72 + i * 20} width={90 + i * 15} height={8} rx={4} fill={`url(#${id})`} opacity={0.45} />
          ))}
          <circle cx={262} cy={122} r={12} fill="none" stroke="white" strokeOpacity={0.25} />
        </svg>
      );
  }
}
