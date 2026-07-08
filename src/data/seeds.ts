import type { ApkItem, ContentCategory, SiteSettings, WebsiteLinkItem } from "@/types/kudo";

const imageFromPrompt = (prompt: string, imageSize: string) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`;

const demoDownload = (name: string) =>
  `data:application/vnd.android.package-archive;base64,${btoa(`Demo APK package for ${name}`)}`;

export const defaultCategories: ContentCategory[] = [
  "APK Downloads",
  "Website Links",
  "Tools",
  "Games",
  "Apps",
  "Trending",
  "Latest Uploads",
];

export const defaultSettings: SiteSettings = {
  siteName: "Kudo Studio",
  logo: imageFromPrompt(
    "minimal geometric neon monogram logo for Kudo Studio, black background, electric blue and violet glow, professional tech branding, crisp vector style",
    "square"
  ),
  favicon: imageFromPrompt(
    "dark futuristic favicon icon for Kudo Studio, glowing K letter, premium black blue purple icon, simple high contrast",
    "square"
  ),
  primaryColor: "#4f7cff",
  secondaryColor: "#9c4dff",
  footerText: "Kudo Studio brings APKs, tools, and curated links into one premium discovery hub.",
  contactEmail: "hello@kudostudio.dev",
  contactLabel: "Studio support",
  adminUsername: "Kudo",
  adminPassword: "Adminkudo",
  popularThreshold: 1600,
  categories: defaultCategories,
};

export const seedApks: ApkItem[] = [
  {
    id: "apk-1",
    slug: "nova-drive",
    name: "Nova Drive",
    icon: imageFromPrompt(
      "sleek mobile app icon for Nova Drive cloud utility, black background, electric blue nebula, premium modern app icon",
      "square_hd"
    ),
    version: "4.8.2",
    sizeLabel: "82 MB",
    sizeInMb: 82,
    description:
      "A polished cloud utility app with encrypted sync, instant file handoff, and performance-focused Android workflows for creators and teams.",
    developer: "Kudo Labs",
    category: "Tools",
    androidVersion: "Android 9+",
    changelog: [
      "Improved transfer speeds on unstable connections.",
      "Added project folder pinning and smart file cleanup.",
      "Refined quick share panel with one-tap team actions.",
    ],
    screenshots: [
      imageFromPrompt(
        "android app screenshot for dark cloud utility dashboard, black interface, neon blue widgets, premium product mockup",
        "portrait_16_9"
      ),
      imageFromPrompt(
        "android app screenshot for file sync timeline, dark glassmorphism cards, blue and purple accents, premium product mockup",
        "portrait_16_9"
      ),
      imageFromPrompt(
        "android app screenshot for transfer analytics charts, futuristic dark ui, electric blue and violet highlights",
        "portrait_16_9"
      ),
    ],
    featured: true,
    latest: true,
    downloadCount: 4821,
    views: 9320,
    uploadDate: "2026-07-02T10:20:00.000Z",
    apkFileName: "nova-drive-v4.8.2.apk",
    downloadUrl: demoDownload("Nova Drive"),
  },
  {
    id: "apk-2",
    slug: "arcade-rush-x",
    name: "Arcade Rush X",
    icon: imageFromPrompt(
      "arcade racing game icon, black background, glowing purple tunnel, electric blue highlights, cinematic premium mobile icon",
      "square_hd"
    ),
    version: "2.1.0",
    sizeLabel: "1.6 GB",
    sizeInMb: 1638,
    description:
      "A neon racing game packed with time trials, unlockable tracks, and kinetic effects tuned for smooth high-speed gameplay.",
    developer: "Velocity Forge",
    category: "Games",
    androidVersion: "Android 10+",
    changelog: [
      "Added two ranked circuits and controller support.",
      "Reworked drift physics for tighter handling.",
      "Reduced loading times for replay mode.",
    ],
    screenshots: [
      imageFromPrompt(
        "mobile racing game screenshot, futuristic highway, purple and blue neon lights, cinematic dark scene",
        "portrait_16_9"
      ),
      imageFromPrompt(
        "mobile racing game garage screen, black and violet user interface, luxury sports vehicle render",
        "portrait_16_9"
      ),
      imageFromPrompt(
        "mobile racing game nitro effect screenshot, electric blue motion blur, dark premium game art",
        "portrait_16_9"
      ),
    ],
    featured: true,
    latest: false,
    downloadCount: 12540,
    views: 15420,
    uploadDate: "2026-06-26T14:45:00.000Z",
    apkFileName: "arcade-rush-x-v2.1.0.apk",
    downloadUrl: demoDownload("Arcade Rush X"),
  },
  {
    id: "apk-3",
    slug: "studio-note-pro",
    name: "Studio Note Pro",
    icon: imageFromPrompt(
      "premium productivity notes app icon, black background, glass card, violet and blue gradients, elegant mobile icon",
      "square_hd"
    ),
    version: "7.2.4",
    sizeLabel: "64 MB",
    sizeInMb: 64,
    description:
      "A focused productivity notebook with structured writing boards, voice snippets, and clean offline-first organization.",
    developer: "Northline Creative",
    category: "Apps",
    androidVersion: "Android 8+",
    changelog: [
      "Introduced smart note grouping by project.",
      "Added offline export packs.",
      "Refined editor contrast for dark mode readability.",
    ],
    screenshots: [
      imageFromPrompt(
        "dark productivity notes mobile screenshot, elegant typography, black interface, blue violet accent cards",
        "portrait_16_9"
      ),
      imageFromPrompt(
        "mobile task board screenshot, glassmorphism cards, premium dark ui, subtle blue and purple glows",
        "portrait_16_9"
      ),
    ],
    featured: false,
    latest: true,
    downloadCount: 3188,
    views: 4440,
    uploadDate: "2026-07-05T08:10:00.000Z",
    apkFileName: "studio-note-pro-v7.2.4.apk",
    downloadUrl: demoDownload("Studio Note Pro"),
  },
];

export const seedLinks: WebsiteLinkItem[] = [
  {
    id: "link-1",
    slug: "pulse-tools",
    title: "Pulse Tools",
    url: "https://example.com/pulse-tools",
    thumbnail: imageFromPrompt(
      "website preview for developer tools platform, black dashboard, electric blue charts, premium saas landing page",
      "landscape_16_9"
    ),
    description:
      "A curated web toolkit for dev teams with uptime widgets, release notes, snippets, and collaboration utilities.",
    category: "Tools",
    tags: ["developer", "dashboard", "analytics"],
    clickCount: 2109,
    views: 5010,
    uploadDate: "2026-07-04T09:30:00.000Z",
    featured: true,
    latest: true,
  },
  {
    id: "link-2",
    slug: "midnight-play",
    title: "Midnight Play",
    url: "https://example.com/midnight-play",
    thumbnail: imageFromPrompt(
      "website preview for dark game library site, premium entertainment layout, black purple neon style",
      "landscape_16_9"
    ),
    description:
      "A stylish gaming portal featuring browser titles, release roundups, and performance-friendly recommendations.",
    category: "Games",
    tags: ["games", "portal", "reviews"],
    clickCount: 3891,
    views: 7420,
    uploadDate: "2026-06-28T13:15:00.000Z",
    featured: true,
    latest: false,
  },
  {
    id: "link-3",
    slug: "creators-index",
    title: "Creators Index",
    url: "https://example.com/creators-index",
    thumbnail: imageFromPrompt(
      "website preview for creative apps index, glossy editorial grid, black background with blue and violet highlights",
      "landscape_16_9"
    ),
    description:
      "A clean catalog of design, writing, and production apps with sharp summaries and category-based discovery.",
    category: "Apps",
    tags: ["creative", "apps", "directory"],
    clickCount: 1120,
    views: 3022,
    uploadDate: "2026-07-06T16:00:00.000Z",
    featured: false,
    latest: true,
  },
];
