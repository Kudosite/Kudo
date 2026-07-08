import { Boxes, Flame, Gamepad2, Globe, Rocket, SearchCode, Smartphone, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { GlassPanel } from "@/components/common/GlassPanel";
import { useKudoStore } from "@/store/useKudoStore";
import type { ContentCategory, DiscoveryFilter } from "@/types/kudo";

const categories: Array<{ label: ContentCategory; icon: LucideIcon }> = [
  { label: "APK Downloads", icon: Smartphone },
  { label: "Website Links", icon: Globe },
  { label: "Tools", icon: Wrench },
  { label: "Games", icon: Gamepad2 },
  { label: "Apps", icon: Boxes },
  { label: "Trending", icon: Flame },
  { label: "Latest Uploads", icon: Rocket },
];

const filters: Array<{ value: DiscoveryFilter; label: string }> = [
  { value: "all", label: "All content" },
  { value: "latest", label: "Latest" },
  { value: "mostViewed", label: "Most viewed" },
  { value: "mostDownloaded", label: "Most downloaded" },
  { value: "games", label: "Games" },
  { value: "apps", label: "Apps" },
  { value: "tools", label: "Tools" },
];

export function CategoryFilterSection() {
  const activeFilter = useKudoStore((state) => state.activeFilter);
  const setActiveFilter = useKudoStore((state) => state.setActiveFilter);
  const setSearchQuery = useKudoStore((state) => state.setSearchQuery);

  return (
    <section className="space-y-6">
      <div id="categories" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map(({ label, icon: Icon }) => (
          <button
            key={label}
            type="button"
            onClick={() => {
              setSearchQuery(label);
              if (label === "Games") setActiveFilter("games");
              else if (label === "Apps") setActiveFilter("apps");
              else if (label === "Tools") setActiveFilter("tools");
              else if (label === "Latest Uploads") setActiveFilter("latest");
              else if (label === "Trending") setActiveFilter("mostViewed");
              else setActiveFilter("all");
            }}
            className="text-left"
          >
            <GlassPanel className="group h-full p-5 transition duration-300 hover:border-white/20 hover:bg-white/10">
              <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white/10">
                <Icon className="size-5 text-[var(--color-primary)]" />
              </div>
              <h3 className="font-display text-2xl text-white">{label}</h3>
              <p className="mt-2 text-sm leading-7 text-white/55">
                Jump directly into curated {label.toLowerCase()} with one focused filter.
              </p>
            </GlassPanel>
          </button>
        ))}
      </div>
      <GlassPanel id="discover" className="p-5">
        <div className="mb-4 flex items-center gap-3">
          <SearchCode className="size-5 text-[var(--color-secondary)]" />
          <p className="text-xs uppercase tracking-[0.3em] text-white/45">Smart filters</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => {
            const active = filter.value === activeFilter;
            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-full px-4 py-2 text-sm transition ${
                  active
                    ? "bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] text-white"
                    : "bg-white/8 text-white/60 hover:bg-white/12 hover:text-white"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </GlassPanel>
    </section>
  );
}
