import { ArrowUpRight, BadgeCheck, Download, Eye, Flame, Globe, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { GlassPanel } from "@/components/common/GlassPanel";
import { formatLongDate, isPopular, type DiscoveryEntry } from "@/lib/kudo-helpers";
import { useKudoStore } from "@/store/useKudoStore";

type DiscoveryCardProps = {
  entry: DiscoveryEntry;
};

export function DiscoveryCard({ entry }: DiscoveryCardProps) {
  const settings = useKudoStore((state) => state.settings);
  const title = entry.kind === "apk" ? entry.item.name : entry.item.title;
  const link = entry.kind === "apk" ? `/apk/${entry.item.slug}` : `/website/${entry.item.slug}`;
  const image = entry.kind === "apk" ? entry.item.icon : entry.item.thumbnail;
  const actionLabel = entry.kind === "apk" ? "APK details" : "Website details";
  const secondaryMetric = entry.kind === "apk" ? `${entry.item.downloadCount} downloads` : `${entry.item.clickCount} clicks`;

  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
      <Link to={link} className="block h-full">
        <GlassPanel className="group flex h-full flex-col overflow-hidden border-white/10 transition duration-300 hover:border-white/20">
          <div className="relative aspect-[16/10] overflow-hidden">
            <img src={image} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070912] via-transparent to-transparent" />
            <div className="absolute left-4 top-4 flex items-center gap-2">
              <span className="rounded-full border border-white/10 bg-black/45 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-white/80">
                {entry.item.category}
              </span>
              {isPopular(entry.item.views, settings) ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-secondary)]/20 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-[var(--color-secondary)]">
                  <Flame className="size-3.5" />
                  Popular
                </span>
              ) : null}
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-4 p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  {entry.kind === "apk" ? (
                    <Smartphone className="size-4 text-[var(--color-primary)]" />
                  ) : (
                    <Globe className="size-4 text-[var(--color-primary)]" />
                  )}
                  <p className="text-xs uppercase tracking-[0.24em] text-white/45">{actionLabel}</p>
                </div>
                <h3 className="font-display text-2xl text-white">{title}</h3>
              </div>
              {entry.item.featured ? <BadgeCheck className="size-5 text-[var(--color-secondary)]" /> : null}
            </div>
            <p className="line-clamp-3 text-sm leading-7 text-white/62">{entry.item.description}</p>
            <div className="mt-auto flex flex-wrap gap-3 text-xs text-white/55">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/6 px-3 py-2">
                <Eye className="size-3.5" />
                {entry.item.views} views
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/6 px-3 py-2">
                <Download className="size-3.5" />
                {secondaryMetric}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/6 px-3 py-2">
                <ArrowUpRight className="size-3.5" />
                {formatLongDate(entry.item.uploadDate)}
              </span>
            </div>
          </div>
        </GlassPanel>
      </Link>
    </motion.div>
  );
}
