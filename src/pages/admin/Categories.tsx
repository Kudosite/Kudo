import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { GlassPanel } from "@/components/common/GlassPanel";
import { useKudoStore } from "@/store/useKudoStore";

export default function Categories() {
  const categories = useKudoStore((state) => state.settings.categories);
  const addCategory = useKudoStore((state) => state.addCategory);
  const removeCategory = useKudoStore((state) => state.removeCategory);
  const [value, setValue] = useState("");

  return (
    <div className="space-y-6">
      <GlassPanel className="p-6">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Categories</p>
        <h1 className="mt-2 font-display text-4xl text-white">Manage discovery categories</h1>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className="flex-1 rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
            placeholder="Add a new category"
          />
          <button
            type="button"
            onClick={() => {
              const trimmed = value.trim();
              if (!trimmed) return;
              addCategory(trimmed as never);
              setValue("");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] px-5 py-3 text-sm font-medium text-white"
          >
            <Plus className="size-4" />
            Add category
          </button>
        </div>
      </GlassPanel>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <GlassPanel key={category} className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="font-display text-2xl text-white">{category}</p>
              <p className="text-sm text-white/50">Available for uploads and filters</p>
            </div>
            <button type="button" onClick={() => removeCategory(category)} className="rounded-full bg-rose-500/15 p-2 text-rose-200 transition hover:bg-rose-500/25">
              <Trash2 className="size-4" />
            </button>
          </GlassPanel>
        ))}
      </div>
    </div>
  );
}
