import { Search, Shield, Sparkles, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { GlassPanel } from "@/components/common/GlassPanel";
import { useKudoStore } from "@/store/useKudoStore";

export function HeroSection() {
  const searchQuery = useKudoStore((state) => state.searchQuery);
  const setSearchQuery = useKudoStore((state) => state.setSearchQuery);

  return (
    <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
      <GlassPanel className="relative overflow-hidden p-8 sm:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,124,255,0.28),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(156,77,255,0.2),transparent_38%)]" />
        <div className="relative space-y-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Dark discovery platform</p>
            <h1 className="max-w-3xl font-display text-5xl leading-[1.05] text-white sm:text-6xl">
              Download better apps. Find sharper tools. Curate the web in one place.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">
              Kudo Studio combines APK releases, curated website links, fast search, and polished admin controls in a premium black, blue, and violet experience.
            </p>
          </motion.div>
          <div className="flex flex-col gap-4">
            <label className="group flex items-center gap-3 rounded-[22px] border border-white/10 bg-black/30 px-5 py-4 transition hover:border-white/20">
              <Search className="size-5 text-[var(--color-primary)]" />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                placeholder="Search app name, website, category, or description..."
              />
            </label>
            <div className="flex flex-wrap gap-3 text-xs text-white/55">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2">
                <Zap className="size-3.5 text-[var(--color-primary)]" />
                Fast local-first architecture
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2">
                <Shield className="size-3.5 text-[var(--color-primary)]" />
                Protected admin workflow
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-4 py-2">
                <Sparkles className="size-3.5 text-[var(--color-secondary)]" />
                Smooth animated glass UI
              </span>
            </div>
          </div>
        </div>
      </GlassPanel>
      <GlassPanel className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-1">
        {[
          ["Total discovery", "APKs, links, and categories in one elegant hub."],
          ["Admin ready", "Upload, edit, delete, and analyze content from a protected dashboard."],
          ["Mobile refined", "Rounded cards, adaptive layouts, and fast-loading sections."],
        ].map(([title, copy], index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 + index * 0.08 }}
            className="rounded-[24px] border border-white/10 bg-black/20 p-5"
          >
            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[var(--color-secondary)]">Feature {index + 1}</p>
            <h2 className="font-display text-2xl text-white">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-white/60">{copy}</p>
          </motion.div>
        ))}
      </GlassPanel>
    </section>
  );
}
