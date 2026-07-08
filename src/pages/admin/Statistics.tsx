import { GlassPanel } from "@/components/common/GlassPanel";
import { getCategorySummary } from "@/lib/kudo-helpers";
import { useKudoStore } from "@/store/useKudoStore";

export default function Statistics() {
  const apks = useKudoStore((state) => state.apks);
  const links = useKudoStore((state) => state.links);
  const categories = useKudoStore((state) => state.settings.categories);

  const topApks = [...apks].sort((a, b) => b.downloadCount - a.downloadCount).slice(0, 5);
  const topLinks = [...links].sort((a, b) => b.clickCount - a.clickCount).slice(0, 5);
  const categorySummary = getCategorySummary(apks, links, categories);

  return (
    <div className="space-y-6">
      <GlassPanel className="p-6">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Statistics</p>
        <h1 className="mt-2 font-display text-4xl text-white">Content analytics</h1>
      </GlassPanel>
      <div className="grid gap-6 xl:grid-cols-3">
        <GlassPanel className="p-6">
          <h2 className="font-display text-3xl text-white">Most downloaded APKs</h2>
          <div className="mt-5 space-y-3">
            {topApks.map((item) => (
              <div key={item.id} className="rounded-[22px] bg-white/6 px-4 py-4">
                <p className="text-white">{item.name}</p>
                <p className="text-sm text-white/45">{item.downloadCount} downloads</p>
              </div>
            ))}
          </div>
        </GlassPanel>
        <GlassPanel className="p-6">
          <h2 className="font-display text-3xl text-white">Most clicked links</h2>
          <div className="mt-5 space-y-3">
            {topLinks.map((item) => (
              <div key={item.id} className="rounded-[22px] bg-white/6 px-4 py-4">
                <p className="text-white">{item.title}</p>
                <p className="text-sm text-white/45">{item.clickCount} clicks</p>
              </div>
            ))}
          </div>
        </GlassPanel>
        <GlassPanel className="p-6">
          <h2 className="font-display text-3xl text-white">Category mix</h2>
          <div className="mt-5 space-y-3">
            {categorySummary.map((item) => (
              <div key={item.category} className="flex items-center justify-between rounded-[22px] bg-white/6 px-4 py-4 text-sm">
                <p className="text-white">{item.category}</p>
                <p className="text-white/50">{item.total}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
