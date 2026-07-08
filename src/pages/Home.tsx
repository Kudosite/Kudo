import { MotionPage } from "@/components/common/MotionPage";
import { PublicLayout } from "@/components/common/PublicLayout";
import { CategoryFilterSection } from "@/components/home/CategoryFilterSection";
import { DiscoverySection } from "@/components/home/DiscoverySection";
import { HeroSection } from "@/components/home/HeroSection";
import {
  getFeaturedContent,
  getLatestContent,
  getTopApks,
  getTrendingLinks,
  getVisibleEntries,
} from "@/lib/kudo-helpers";
import { useKudoStore } from "@/store/useKudoStore";

export default function Home() {
  const apks = useKudoStore((state) => state.apks);
  const links = useKudoStore((state) => state.links);
  const searchQuery = useKudoStore((state) => state.searchQuery);
  const activeFilter = useKudoStore((state) => state.activeFilter);

  const visible = getVisibleEntries(apks, links, searchQuery, activeFilter);
  const featured = getFeaturedContent(apks, links);
  const latest = getLatestContent(apks, links);
  const topApks = getTopApks(apks).map((item) => ({ kind: "apk" as const, item }));
  const trendingLinks = getTrendingLinks(links).map((item) => ({ kind: "link" as const, item }));

  return (
    <PublicLayout>
      <MotionPage>
        <div className="space-y-10">
          <HeroSection />
          <CategoryFilterSection />
          <DiscoverySection
            eyebrow="Live search"
            title="Search and filter across everything"
            description="Type any app name, website title, category, or description and refine the feed with fast client-side filters."
            entries={visible.slice(0, 6)}
          />
          <DiscoverySection
            eyebrow="Featured"
            title="Editor-picked spotlight"
            description="Highlighted APKs and links with premium presentation, high engagement, and quick-access details."
            entries={featured}
          />
          <DiscoverySection
            eyebrow="Trending"
            title="Top APK downloads"
            description="Most downloaded Android packages with strong engagement and immediate access to rich metadata."
            entries={topApks}
          />
          <DiscoverySection
            eyebrow="Latest"
            title="Fresh uploads"
            description="Recently added releases and links surfaced automatically from the content repository."
            entries={latest}
          />
          <div id="latest">
            <DiscoverySection
              eyebrow="Website links"
              title="Curated web destinations"
              description="Useful tools, gaming portals, and app directories with live click and view tracking."
              entries={trendingLinks}
            />
          </div>
        </div>
      </MotionPage>
    </PublicLayout>
  );
}
