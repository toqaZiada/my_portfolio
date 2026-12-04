import { Plus } from "lucide-react";

/** Small marker shown on placeholder entries so it's obvious what to edit. */
export default function PlaceholderNote({ file = "src/data/portfolio.ts" }: { file?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-dashed border-ember-400/40 bg-ember-400/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ember-400/90">
      <Plus className="h-3 w-3" aria-hidden="true" />
      Placeholder · edit {file}
    </span>
  );
}
