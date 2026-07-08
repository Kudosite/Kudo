import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { LinkEditor } from "@/components/admin/LinkEditor";
import { GlassPanel } from "@/components/common/GlassPanel";
import { formatLongDate } from "@/lib/kudo-helpers";
import { useKudoStore } from "@/store/useKudoStore";
import type { WebsiteLinkItem } from "@/types/kudo";

export default function Links() {
  const links = useKudoStore((state) => state.links);
  const deleteLink = useKudoStore((state) => state.deleteLink);
  const [editing, setEditing] = useState<WebsiteLinkItem | null>(null);

  return (
    <div className="space-y-6">
      <LinkEditor editing={editing} onFinishEdit={() => setEditing(null)} />
      <GlassPanel className="overflow-hidden p-6">
        <div className="mb-5">
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Content management</p>
          <h2 className="mt-2 font-display text-3xl text-white">Website links</h2>
        </div>
        <div className="space-y-3">
          {links.map((item) => (
            <div key={item.id} className="grid gap-4 rounded-[24px] bg-white/6 p-4 lg:grid-cols-[1.4fr_repeat(4,0.7fr)_auto] lg:items-center">
              <div className="flex items-center gap-4">
                <img src={item.thumbnail} alt={item.title} className="size-14 rounded-2xl object-cover" />
                <div>
                  <p className="text-white">{item.title}</p>
                  <p className="text-sm text-white/45 line-clamp-1">{item.url}</p>
                </div>
              </div>
              <p className="text-sm text-white/55">{item.category}</p>
              <p className="text-sm text-white/55">{item.views} views</p>
              <p className="text-sm text-white/55">{item.clickCount} clicks</p>
              <p className="text-sm text-white/55">{formatLongDate(item.uploadDate)}</p>
              <div className="flex gap-2">
                <button type="button" onClick={() => setEditing(item)} className="rounded-full bg-white/10 p-2 text-white/75 transition hover:bg-white/15">
                  <Pencil className="size-4" />
                </button>
                <button type="button" onClick={() => deleteLink(item.id)} className="rounded-full bg-rose-500/15 p-2 text-rose-200 transition hover:bg-rose-500/25">
                  <Trash2 className="size-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}
