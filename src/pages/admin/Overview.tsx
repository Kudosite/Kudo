import { Download, Eye, Globe, HardDrive, Sparkles, Smartphone } from "lucide-react";
import { GlassPanel } from "@/components/common/GlassPanel";
import { estimateStorageUsage, getRecentUploads } from "@/lib/kudo-helpers";
import { useKudoStore } from "@/store/useKudoStore";

export default function Overview() {
  const apks = useKudoStore((state) => state.apks);
  const links = useKudoStore((state) => state.links);
  const settings = useKudoStore((state) => state.settings);

  const metrics = [
    { label: "Total APKs", value: apks.length, icon: Smartphone, helper: "Published Android packages" },
    { label: "Total Links", value: links.length, icon: Globe, helper: "Curated web destinations" },
    {
      label: "Total Views",
      value: apks.reduce((sum, item) => sum + item.views, 0) + links.reduce((sum, item) => sum + item.views, 0),
      icon: Eye,
      helper: "Combined content reach",
    },
    {
      label: "Total Downloads",
      value: apks.reduce((sum, item) => sum + item.downloadCount, 0),
      icon: Download,
      helper: "APK download activity",
    },
  ];

  const recent = getRecentUploads(apks, links);
  const storageUsage = estimateStorageUsage(apks, links, settings);

  return (
    <div className="space-y-6">
      <GlassPanel className="p-6">
        <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Overview</p>
        <h1 className="mt-2 font-display text-4xl text-white">Kudo Studio dashboard</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">
          Monitor uploads, engagement, and storage from one responsive admin workspace.
        </p>
      </GlassPanel>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon, helper }) => (
          <GlassPanel key={label} className="p-5">
            <div className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-white/10">
              <Icon className="size-5 text-[var(--color-primary)]" />
            </div>
            <p className="text-xs uppercase tracking-[0.25em] text-white/35">{label}</p>
            <p className="mt-2 font-display text-4xl text-white">{value}</p>
            <p className="mt-3 text-sm text-white/55">{helper}</p>
          </GlassPanel>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_0.42fr]">
        <GlassPanel className="p-6">
          <div className="flex items-center gap-3">
            <Sparkles className="size-5 text-[var(--color-secondary)]" />
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/35">Recent uploads</p>
              <h2 className="font-display text-3xl text-white">Latest activity</h2>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            {recent.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-[24px] bg-white/6 px-4 py-4 text-sm">
                <div>
                  <p className="text-white">{item.title}</p>
                  <p className="text-white/45">{item.kind}</p>
                </div>
                <p className="text-white/45">{item.date}</p>
              </div>
            ))}
          </div>
        </GlassPanel>
        <GlassPanel className="space-y-4 p-6">
          <div className="flex items-center gap-3">
            <HardDrive className="size-5 text-[var(--color-primary)]" />
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-white/35">Storage usage</p>
              <h2 className="font-display text-3xl text-white">{storageUsage}</h2>
            </div>
          </div>
          <div className="rounded-[24px] bg-white/6 p-4 text-sm leading-7 text-white/60">
            Local storage powers the current build while the repository layer stays ready for a future backend or database migration.
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
