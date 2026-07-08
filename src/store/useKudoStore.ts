import { create } from "zustand";
import { persist } from "zustand/middleware";
import { defaultSettings, seedApks, seedLinks } from "@/data/seeds";
import { normalizeUrl, slugify } from "@/lib/kudo-helpers";
import type { AdminSession, ApkItem, DiscoveryFilter, SiteSettings, WebsiteLinkItem } from "@/types/kudo";

type ApkInput = Omit<ApkItem, "id" | "slug" | "views" | "downloadCount" | "uploadDate"> & {
  id?: string;
  uploadDate?: string;
  views?: number;
  downloadCount?: number;
};

type LinkInput = Omit<WebsiteLinkItem, "id" | "slug" | "views" | "clickCount" | "uploadDate"> & {
  id?: string;
  uploadDate?: string;
  views?: number;
  clickCount?: number;
};

type KudoState = {
  settings: SiteSettings;
  session: AdminSession;
  apks: ApkItem[];
  links: WebsiteLinkItem[];
  searchQuery: string;
  activeFilter: DiscoveryFilter;
  setSearchQuery: (value: string) => void;
  setActiveFilter: (value: DiscoveryFilter) => void;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  saveApk: (input: ApkInput) => void;
  deleteApk: (id: string) => void;
  saveLink: (input: LinkInput) => void;
  deleteLink: (id: string) => void;
  incrementApkView: (slug: string) => void;
  incrementApkDownload: (slug: string) => void;
  incrementLinkView: (slug: string) => void;
  incrementLinkClick: (slug: string) => void;
  updateSettings: (input: Partial<SiteSettings>) => void;
  addCategory: (value: SiteSettings["categories"][number]) => void;
  removeCategory: (value: string) => void;
};

const initialSession: AdminSession = {
  isAuthenticated: false,
  username: "",
  lastLoginAt: null,
};

const nowIso = () => new Date().toISOString();

const upsertById = <T extends { id: string }>(items: T[], nextItem: T) => {
  const index = items.findIndex((item) => item.id === nextItem.id);
  if (index === -1) {
    return [nextItem, ...items];
  }

  const next = [...items];
  next[index] = nextItem;
  return next;
};

export const useKudoStore = create<KudoState>()(
  persist(
    (set, get) => ({
      settings: defaultSettings,
      session: initialSession,
      apks: seedApks,
      links: seedLinks,
      searchQuery: "",
      activeFilter: "all",
      setSearchQuery: (value) => set({ searchQuery: value }),
      setActiveFilter: (value) => set({ activeFilter: value }),
      login: (username, password) => {
        const { settings } = get();
        const matches = username === settings.adminUsername && password === settings.adminPassword;
        if (matches) {
          set({
            session: {
              isAuthenticated: true,
              username,
              lastLoginAt: nowIso(),
            },
          });
        }
        return matches;
      },
      logout: () => set({ session: initialSession }),
      saveApk: (input) =>
        set((state) => {
          const id = input.id ?? crypto.randomUUID();
          const existing = state.apks.find((item) => item.id === id);
          const nextItem: ApkItem = {
            id,
            slug: slugify(input.name) || id,
            name: input.name,
            icon: input.icon,
            version: input.version,
            sizeLabel: input.sizeLabel,
            sizeInMb: input.sizeInMb,
            description: input.description,
            developer: input.developer,
            category: input.category,
            androidVersion: input.androidVersion,
            changelog: input.changelog,
            screenshots: input.screenshots,
            featured: input.featured,
            latest: input.latest,
            apkFileName: input.apkFileName,
            downloadUrl: input.downloadUrl,
            uploadDate: existing?.uploadDate ?? input.uploadDate ?? nowIso(),
            downloadCount: existing?.downloadCount ?? input.downloadCount ?? 0,
            views: existing?.views ?? input.views ?? 0,
          };
          return { apks: upsertById(state.apks, nextItem) };
        }),
      deleteApk: (id) => set((state) => ({ apks: state.apks.filter((item) => item.id !== id) })),
      saveLink: (input) =>
        set((state) => {
          const id = input.id ?? crypto.randomUUID();
          const existing = state.links.find((item) => item.id === id);
          const nextItem: WebsiteLinkItem = {
            id,
            slug: slugify(input.title) || id,
            title: input.title,
            url: normalizeUrl(input.url),
            thumbnail: input.thumbnail,
            description: input.description,
            category: input.category,
            tags: input.tags,
            featured: input.featured,
            latest: input.latest,
            uploadDate: existing?.uploadDate ?? input.uploadDate ?? nowIso(),
            clickCount: existing?.clickCount ?? input.clickCount ?? 0,
            views: existing?.views ?? input.views ?? 0,
          };
          return { links: upsertById(state.links, nextItem) };
        }),
      deleteLink: (id) => set((state) => ({ links: state.links.filter((item) => item.id !== id) })),
      incrementApkView: (slug) =>
        set((state) => ({
          apks: state.apks.map((item) => (item.slug === slug ? { ...item, views: item.views + 1 } : item)),
        })),
      incrementApkDownload: (slug) =>
        set((state) => ({
          apks: state.apks.map((item) =>
            item.slug === slug ? { ...item, downloadCount: item.downloadCount + 1 } : item
          ),
        })),
      incrementLinkView: (slug) =>
        set((state) => ({
          links: state.links.map((item) => (item.slug === slug ? { ...item, views: item.views + 1 } : item)),
        })),
      incrementLinkClick: (slug) =>
        set((state) => ({
          links: state.links.map((item) =>
            item.slug === slug ? { ...item, clickCount: item.clickCount + 1 } : item
          ),
        })),
      updateSettings: (input) => set((state) => ({ settings: { ...state.settings, ...input } })),
      addCategory: (value) =>
        set((state) => ({
          settings: state.settings.categories.includes(value)
            ? state.settings
            : { ...state.settings, categories: [...state.settings.categories, value] },
        })),
      removeCategory: (value) =>
        set((state) => ({
          settings: {
            ...state.settings,
            categories: state.settings.categories.filter((item) => item !== value),
          },
        })),
    }),
    {
      name: "kudo-studio-store",
      partialize: (state) => ({
        settings: state.settings,
        session: state.session,
        apks: state.apks,
        links: state.links,
      }),
    }
  )
);
