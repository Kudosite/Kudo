import { ArrowUpRight, Eye, Globe, MousePointerClick } from "lucide-react";
import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { MotionPage } from "@/components/common/MotionPage";
import { PublicLayout } from "@/components/common/PublicLayout";
import { GlassPanel } from "@/components/common/GlassPanel";
import { DiscoveryCard } from "@/components/home/DiscoveryCard";
import { formatLongDate, getTrendingLinks } from "@/lib/kudo-helpers";
import { useKudoStore } from "@/store/useKudoStore";

export default function WebsiteDetails() {
  const { slug = "" } = useParams();
  const links = useKudoStore((state) => state.links);
  const incrementLinkView = useKudoStore((state) => state.incrementLinkView);
  const incrementLinkClick = useKudoStore((state) => state.incrementLinkClick);
  const item = links.find((entry) => entry.slug === slug);

  useEffect(() => {
    if (item) {
      incrementLinkView(item.slug);
    }
  }, [incrementLinkView, item]);

  if (!item) {
    return <Navigate to="/" replace />;
  }

  const related = getTrendingLinks(links.filter((entry) => entry.id !== item.id), 3).map((entry) => ({
    kind: "link" as const,
    item: entry,
  }));

  return (
    <PublicLayout>
      <MotionPage>
        <div className="space-y-8">
          <GlassPanel className="overflow-hidden p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
              <img src={item.thumbnail} alt={item.title} className="aspect-[16/10] w-full rounded-[32px] object-cover" />
              <div className="space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Website details</p>
                  <h1 className="mt-3 font-display text-5xl text-white">{item.title}</h1>
                  <p className="mt-4 text-sm leading-7 text-white/65">{item.description}</p>
                </div>
                <div className="flex flex-wrap gap-3 text-sm text-white/65">
                  <span className="rounded-full bg-white/8 px-4 py-2">{item.category}</span>
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/8 px-4 py-2">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[24px] bg-white/6 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/35">Views</p>
                    <p className="mt-2 text-2xl text-white">{item.views}</p>
                  </div>
                  <div className="rounded-[24px] bg-white/6 p-4">
                    <p className="text-xs uppercase tracking-[0.25em] text-white/35">Clicks</p>
                    <p className="mt-2 text-2xl text-white">{item.clickCount}</p>
                  </div>
                </div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => incrementLinkClick(item.slug)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] px-6 py-3 text-sm font-medium text-white"
                >
                  <ArrowUpRight className="size-4" />
                  Visit Website
                </a>
                <div className="space-y-3 text-sm text-white/60">
                  <p className="flex items-center gap-3">
                    <Globe className="size-4 text-[var(--color-primary)]" />
                    {item.url}
                  </p>
                  <p className="flex items-center gap-3">
                    <Eye className="size-4 text-[var(--color-primary)]" />
                    Uploaded {formatLongDate(item.uploadDate)}
                  </p>
                  <p className="flex items-center gap-3">
                    <MousePointerClick className="size-4 text-[var(--color-primary)]" />
                    Clicks are tracked every time users open the external site.
                  </p>
                </div>
              </div>
            </div>
          </GlassPanel>
          <section className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Keep exploring</p>
                <h2 className="mt-2 font-display text-3xl text-white">Related website picks</h2>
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
