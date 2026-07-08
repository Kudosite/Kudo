import type { ApkItem, ContentCategory, DiscoveryFilter, SiteSettings, WebsiteLinkItem } from "@/types/kudo";

export type DiscoveryEntry =
  | { kind: "apk"; item: ApkItem }
  | { kind: "link"; item: WebsiteLinkItem };

const toTimestamp = (date: string) => new Date(date).getTime();

export const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);

export const formatLongDate = (value: string) =>
  new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(value));

export const isPopular = (views: number, settings: SiteSettings) => views >= settings.popularThreshold;

export const toDiscoveryEntries = (apks: ApkItem[], links: WebsiteLinkItem[]): DiscoveryEntry[] => [
  ...apks.map((item) => ({ kind: "apk" as const, item })),
  ...links.map((item) => ({ kind: "link" as const, item })),
];

export const matchDiscovery = (entry: DiscoveryEntry, search: string) => {
  if (!search.trim()) {
    return true;
  }

  const query = search.trim().toLowerCase();
  const searchable = entry.kind === "apk"
    ? [entry.item.name, entry.item.category, entry.item.description, entry.item.developer]
    : [entry.item.title, entry.item.category, entry.item.description, entry.item.tags.join(" ")];

  return searchable.some((part) => part.toLowerCase().includes(query));
};

const matchesFilter = (entry: DiscoveryEntry, filter: DiscoveryFilter) => {
  if (filter === "all") {
    return true;
  }

  if (filter === "latest") {
    return entry.item.latest;
  }

  if (filter === "games") {
    return entry.item.category === "Games";
  }

  if (filter === "apps") {
    return entry.item.category === "Apps";
  }

  if (filter === "tools") {
    return entry.item.category === "Tools";
  }

  return true;
};

const sortDiscovery = (left: DiscoveryEntry, right: DiscoveryEntry, filter: DiscoveryFilter) => {
  if (filter === "mostViewed") {
    return right.item.views - left.item.views;
  }

  if (filter === "mostDownloaded") {
    const leftDownloads = left.kind === "apk" ? left.item.downloadCount : left.item.clickCount;
    const rightDownloads = right.kind === "apk" ? right.item.downloadCount : right.item.clickCount;
    return rightDownloads - leftDownloads;
  }

  return toTimestamp(right.item.uploadDate) - toTimestamp(left.item.uploadDate);
};

export const getVisibleEntries = (
  apks: ApkItem[],
  links: WebsiteLinkItem[],
  search: string,
  filter: DiscoveryFilter
) =>
  toDiscoveryEntries(apks, links)
    .filter((entry) => matchDiscovery(entry, search))
    .filter((entry) => matchesFilter(entry, filter))
    .sort((left, right) => sortDiscovery(left, right, filter));

export const getTopApks = (apks: ApkItem[], limit = 3) => [...apks].sort((a, b) => b.downloadCount - a.downloadCount).slice(0, limit);

export const getTrendingLinks = (links: WebsiteLinkItem[], limit = 3) =>
  [...links].sort((a, b) => b.views + b.clickCount - (a.views + a.clickCount)).slice(0, limit);

export const getLatestContent = (apks: ApkItem[], links: WebsiteLinkItem[], limit = 4) =>
  toDiscoveryEntries(apks, links)
    .sort((left, right) => toTimestamp(right.item.uploadDate) - toTimestamp(left.item.uploadDate))
    .slice(0, limit);

export const getFeaturedContent = (apks: ApkItem[], links: WebsiteLinkItem[], limit = 4) =>
  toDiscoveryEntries(
    apks.filter((item) => item.featured),
    links.filter((item) => item.featured)
  )
    .sort((left, right) => right.item.views - left.item.views)
    .slice(0, limit);

export const getRecentUploads = (apks: ApkItem[], links: WebsiteLinkItem[], limit = 5) =>
  getLatestContent(apks, links, limit).map((entry) => ({
    id: entry.item.id,
    title: entry.kind === "apk" ? entry.item.name : entry.item.title,
    kind: entry.kind === "apk" ? "APK" : "Link",
    date: formatLongDate(entry.item.uploadDate),
  }));

export const estimateStorageUsage = (apks: ApkItem[], links: WebsiteLinkItem[], settings: SiteSettings) => {
  const raw = JSON.stringify({ apks, links, settings }).length;
  const kb = raw / 1024;
  if (kb < 1024) {
    return `${kb.toFixed(1)} KB`;
  }
  return `${(kb / 1024).toFixed(2)} MB`;
};

export const getCategorySummary = (apks: ApkItem[], links: WebsiteLinkItem[], categories: ContentCategory[]) =>
  categories.map((category) => ({
    category,
    total:
      apks.filter((item) => item.category === category).length +
      links.filter((item) => item.category === category).length,
  }));

export const normalizeUrl = (value: string) => {
  if (!value.trim()) {
    return "";
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  return `https://${value}`;
};
