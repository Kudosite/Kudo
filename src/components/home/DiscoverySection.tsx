import { SectionHeading } from "@/components/common/SectionHeading";
import { DiscoveryCard } from "@/components/home/DiscoveryCard";
import type { DiscoveryEntry } from "@/lib/kudo-helpers";

type DiscoverySectionProps = {
  eyebrow: string;
  title: string;
  description: string;
  entries: DiscoveryEntry[];
};

export function DiscoverySection({ eyebrow, title, description, entries }: DiscoverySectionProps) {
  if (!entries.length) {
    return null;
  }

  return (
    <section className="space-y-6">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {entries.map((entry) => (
          <DiscoveryCard key={entry.item.id} entry={entry} />
        ))}
      </div>
    </section>
  );
}
