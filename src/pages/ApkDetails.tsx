import { Download, Eye, Layers, Smartphone } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { MotionPage } from "@/components/common/MotionPage";
import { PublicLayout } from "@/components/common/PublicLayout";
import { GlassPanel } from "@/components/common/GlassPanel";
import { DiscoveryCard } from "@/components/home/DiscoveryCard";
import { formatLongDate, getTopApks } from "@/lib/kudo-helpers";
import { useKudoStore } from "@/store/useKudoStore";

export default function ApkDetails() {
  const { slug = "" } = useParams();
  const apks = useKudoStore((state) => state.apks);
  const incrementApkView = useKudoStore((state) => state.incrementApkView);
  const incrementApkDownload = useKudoStore((state) => state.incrementApkDownload);
  const apk = apks.find((item) => item.slug === slug);

  useEffect(() => {
    if (apk) {
      incrementApkView(apk.slug);
    }
  }, [apk, incrementApkView]);

  if (!apk) {
    return <Navigate to="/" replace />;
  }

  const related = getTopApks(apks.filter((item) => item.id !== apk.id), 3).map((item) => ({ kind: "apk" as const, item }));

  return (
    <PublicLayout>
      <MotionPage>
        <div className="space-y-8">
          <GlassPanel className="overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="relative min-h-[360px] overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(79,124,255,0.3),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(156,77,255,0.25),transparent_30%)] p-8 sm:p-10">
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">APK details</p>
                    <h1 className="font-display text-5xl text-white">{apk.name}</h1>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65">{apk.description}</p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3 text-sm text-white/70">
                    <span className="rounded-full bg-white/8 px-4 py-2">{apk.category}</span>
                    <span className="rounded-full bg-white/8 px-4 py-2">{apk.version}</span>
                    <span className="rounded-full bg-white/8 px-4 py-2">{apk.sizeLabel}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-8">
                <img src={apk.icon} alt={apk.name} className="size-28 rounded-[28px] object-cover" />
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[24px] bg-white/6 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/35">Views</p>
                    <p className="mt-2 text-2xl text-white">{apk.views}</p>
                  </div>
                  <div className="rounded-[24px] bg-white/6 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/35">Downloads</p>
                    <p className="mt-2 text-2xl text-white">{apk.downloadCount}</p>
                  </div>
                </div>
                <a
                  href={apk.downloadUrl}
                  download={apk.apkFileName}
                  onClick={() => incrementApkDownload(apk.slug)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] px-6 py-3 text-sm font-medium text-white"
                >
                  <Download className="size-4" />
                  Download APK
                </a>
                <div className="space-y-3 text-sm text-white/60">
                  <p className="flex items-center gap-3">
                    <Smartphone className="size-4 text-[var(--color-primary)]" />
                    Android {apk.androidVersion}
                  </p>
                  <p className="flex items-center gap-3">
                    <Layers className="size-4 text-[var(--color-primary)]" />
                    Developer: {apk.developer}
                  </p>
                  <p className="flex items-center gap-3">
                    <Eye className="size-4 text-[var(--color-primary)]" />
                    Uploaded {formatLongDate(apk.uploadDate)}
                  </p>
                </div>
              </div>
            </div>
          </GlassPanel>
          <div className="grid gap-6 lg:grid-cols-[1fr_0.35fr]">
            <GlassPanel className="p-6">
              <h2 className="font-display text-3xl text-white">Screenshot Gallery</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {apk.screenshots.map((shot) => (
                  <img key={shot} src={shot} alt={`${apk.name} screenshot`} className="aspect-[9/16] w-full rounded-[24px] object-cover" />
                ))}
              </div>
            </GlassPanel>
            <GlassPanel className="p-6">
              <h2 className="font-display text-3xl text-white">Changelog</h2>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/65">
                {apk.changelog.map((item) => (
                  <li key={item} className="rounded-2xl bg-white/6 px-4 py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </GlassPanel>
          </div>
          <section className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">More downloads</p>
                <h2 className="mt-2 font-display text-3xl text-white">Related APK picks</h2>
              </div>
              <Link to="/" className="rounded-full bg-white/8 px-4 py-2 text-sm text-white/70 transition hover:bg-white/12 hover:text-white">
                Back home
              </Link>
            </div>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {related.map((entry) => (
                <DiscoveryCard key={entry.item.id} entry={entry} />
              ))}
            </div>
          </section>
        </div>
      </MotionPage>
    </PublicLayout>
  );
}
