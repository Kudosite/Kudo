export type ContentCategory =
  | "APK Downloads"
  | "Website Links"
  | "Tools"
  | "Games"
  | "Apps"
  | "Trending"
  | "Latest Uploads";

export type DiscoveryFilter =
  | "all"
  | "latest"
  | "mostViewed"
  | "mostDownloaded"
  | "games"
  | "apps"
  | "tools";

export type ApkItem = {
  id: string;
  slug: string;
  name: string;
  icon: string;
  version: string;
  sizeLabel: string;
  sizeInMb: number;
  description: string;
  developer: string;
  category: ContentCategory;
  androidVersion: string;
  changelog: string[];
  screenshots: string[];
  featured: boolean;
  latest: boolean;
  downloadCount: number;
  views: number;
  uploadDate: string;
  apkFileName: string;
  downloadUrl: string;
};

export type WebsiteLinkItem = {
  id: string;
  slug: string;
  title: string;
  url: string;
  thumbnail: string;
  description: string;
  category: ContentCategory;
  tags: string[];
  clickCount: number;
  views: number;
  uploadDate: string;
  featured: boolean;
  latest: boolean;
};

export type SiteSettings = {
  siteName: string;
  logo: string;
  favicon: string;
  primaryColor: string;
  secondaryColor: string;
  footerText: string;
  contactEmail: string;
  contactLabel: string;
  adminUsername: string;
  adminPassword: string;
  popularThreshold: number;
  categories: ContentCategory[];
};

export type AdminSession = {
  isAuthenticated: boolean;
  username: string;
  lastLoginAt: string | null;
};

export type DashboardMetric = {
  label: string;
  value: string;
  helper: string;
};
