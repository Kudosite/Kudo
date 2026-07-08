## 1. Architecture Design
```mermaid
flowchart LR
    A["React Client"] --> B["Routing Layer"]
    B --> C["Page Components"]
    C --> D["Reusable UI Components"]
    C --> E["Zustand State Stores"]
    E --> F["Local Persistence Adapter"]
    F --> G["Browser Local Storage"]
    E --> H["Analytics And Counters Service"]
    E --> I["Session Auth Service"]
    D --> J["Tailwind Design System"]
    H --> G
    I --> G
    F -. "Database-ready repository contract" .-> K["Future Backend API"]
    K -. "Optional persistent storage" .-> L["Future SQL Database"]
```

## 2. Technology Description
- Frontend: React 18 + TypeScript + Vite + React Router DOM + Tailwind CSS + Zustand
- Initialization Tool: `vite-init` using the `react-ts` template
- Styling and animation: Tailwind utility system, CSS variables, and motion-first transitions using lightweight React animation patterns
- Icons: `lucide-react`
- Backend: None for the first release, with a repository abstraction to enable later API integration
- Database: None for the first release, using `localStorage` persistence with a schema designed for easy migration to SQLite, PostgreSQL, or another SQL database
- File handling: client-side object URLs and metadata persistence for demo mode, with replaceable adapters for real file upload endpoints later

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Public home page with hero, categories, search, filters, and curated sections |
| /apk/:slug | Public APK detail page with screenshots, metadata, and download action |
| /link/:slug | Public website detail page with description, tags, and visit action |
| /admin-login | Hidden admin authentication page |
| /admin | Protected dashboard overview route |
| /admin/apks | Protected APK management and upload route |
| /admin/links | Protected website link management and upload route |
| /admin/categories | Protected category management route |
| /admin/statistics | Protected analytics route |
| /admin/users | Optional protected users management placeholder route |
| /admin/settings | Protected site settings and security route |

## 4. API Definitions
No backend API is required for the initial delivery. The application will use interface-driven repository modules so the public and admin flows behave like a production app while persisting data locally.

```ts
export type ContentCategory =
  | "apk-downloads"
  | "website-links"
  | "tools"
  | "games"
  | "apps"
  | "trending"
  | "latest-uploads";

export interface ApkEntry {
  id: string;
  slug: string;
  appName: string;
  iconUrl: string;
  bannerUrl: string;
  apkFileName: string;
  apkDownloadUrl: string;
  version: string;
  sizeLabel: string;
  description: string;
  developer: string;
  category: ContentCategory;
  androidVersion: string;
  changelog: string[];
  screenshots: string[];
  featured: boolean;
  latest: boolean;
  totalViews: number;
  downloadCount: number;
  uploadDate: string;
}

export interface WebsiteLinkEntry {
  id: string;
  slug: string;
  title: string;
  url: string;
  thumbnailUrl: string;
  description: string;
  category: ContentCategory;
  tags: string[];
  totalViews: number;
  clickCount: number;
  uploadDate: string;
}

export interface SiteSettings {
  websiteName: string;
  logoUrl: string;
  faviconUrl: string;
  primaryColor: string;
  secondaryColor: string;
  footerText: string;
  contactEmail: string;
  contactLabel: string;
  adminUsername: string;
  adminPassword: string;
}

export interface DashboardStats {
  totalApks: number;
  totalLinks: number;
  totalViews: number;
  totalDownloads: number;
  totalClicks: number;
  storageUsageLabel: string;
}
```

## 5. Client-Side Module Architecture
```mermaid
flowchart TD
    A["Routes"] --> B["Pages"]
    B --> C["Feature Components"]
    C --> D["Shared UI Components"]
    B --> E["Zustand Stores"]
    E --> F["Repository Layer"]
    F --> G["Local Storage Adapter"]
    E --> H["Selectors And Derived Metrics"]
    B --> I["Guards And Session Utilities"]
    D --> J["Theme Tokens"]
```

## 6. Data Model

### 6.1 Data Model Definition
```mermaid
erDiagram
    APK_ENTRY {
        string id
        string slug
        string appName
        string iconUrl
        string bannerUrl
        string apkFileName
        string apkDownloadUrl
        string version
        string sizeLabel
        string description
        string developer
        string category
        string androidVersion
        int totalViews
        int downloadCount
        boolean featured
        boolean latest
        string uploadDate
    }

    APK_SCREENSHOT {
        string id
        string apkEntryId
        string imageUrl
        int sortOrder
    }

    APK_CHANGELOG_ITEM {
        string id
        string apkEntryId
        string label
        int sortOrder
    }

    WEBSITE_LINK_ENTRY {
        string id
        string slug
        string title
        string url
        string thumbnailUrl
        string description
        string category
        int totalViews
        int clickCount
        string uploadDate
    }

    WEBSITE_TAG {
        string id
        string websiteLinkEntryId
        string label
    }

    SITE_SETTINGS {
        string id
        string websiteName
        string logoUrl
        string faviconUrl
        string primaryColor
        string secondaryColor
        string footerText
        string contactEmail
        string contactLabel
        string adminUsername
        string adminPassword
    }

    SESSION_STATE {
        string id
        boolean isAuthenticated
        string loginTimestamp
    }

    APK_ENTRY ||--o{ APK_SCREENSHOT : "has"
    APK_ENTRY ||--o{ APK_CHANGELOG_ITEM : "has"
    WEBSITE_LINK_ENTRY ||--o{ WEBSITE_TAG : "has"
```

### 6.2 Data Definition Language
```sql
CREATE TABLE apk_entries (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  app_name TEXT NOT NULL,
  icon_url TEXT NOT NULL,
  banner_url TEXT NOT NULL,
  apk_file_name TEXT NOT NULL,
  apk_download_url TEXT NOT NULL,
  version TEXT NOT NULL,
  size_label TEXT NOT NULL,
  description TEXT NOT NULL,
  developer TEXT NOT NULL,
  category TEXT NOT NULL,
  android_version TEXT NOT NULL,
  featured INTEGER NOT NULL DEFAULT 0,
  latest INTEGER NOT NULL DEFAULT 0,
  total_views INTEGER NOT NULL DEFAULT 0,
  download_count INTEGER NOT NULL DEFAULT 0,
  upload_date TEXT NOT NULL
);

CREATE TABLE apk_screenshots (
  id TEXT PRIMARY KEY,
  apk_entry_id TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (apk_entry_id) REFERENCES apk_entries(id) ON DELETE CASCADE
);

CREATE TABLE apk_changelog_items (
  id TEXT PRIMARY KEY,
  apk_entry_id TEXT NOT NULL,
  label TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  FOREIGN KEY (apk_entry_id) REFERENCES apk_entries(id) ON DELETE CASCADE
);

CREATE TABLE website_link_entries (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  total_views INTEGER NOT NULL DEFAULT 0,
  click_count INTEGER NOT NULL DEFAULT 0,
  upload_date TEXT NOT NULL
);

CREATE TABLE website_tags (
  id TEXT PRIMARY KEY,
  website_link_entry_id TEXT NOT NULL,
  label TEXT NOT NULL,
  FOREIGN KEY (website_link_entry_id) REFERENCES website_link_entries(id) ON DELETE CASCADE
);

CREATE TABLE site_settings (
  id TEXT PRIMARY KEY,
  website_name TEXT NOT NULL,
  logo_url TEXT NOT NULL,
  favicon_url TEXT NOT NULL,
  primary_color TEXT NOT NULL,
  secondary_color TEXT NOT NULL,
  footer_text TEXT NOT NULL,
  contact_email TEXT NOT NULL,
  contact_label TEXT NOT NULL,
  admin_username TEXT NOT NULL,
  admin_password TEXT NOT NULL
);

CREATE TABLE session_state (
  id TEXT PRIMARY KEY,
  is_authenticated INTEGER NOT NULL DEFAULT 0,
  login_timestamp TEXT
);

CREATE INDEX idx_apk_entries_category ON apk_entries(category);
CREATE INDEX idx_apk_entries_views ON apk_entries(total_views DESC);
CREATE INDEX idx_apk_entries_downloads ON apk_entries(download_count DESC);
CREATE INDEX idx_website_links_category ON website_link_entries(category);
CREATE INDEX idx_website_links_views ON website_link_entries(total_views DESC);
CREATE INDEX idx_website_links_clicks ON website_link_entries(click_count DESC);
```

## 7. Implementation Notes
- Use a single source of truth in Zustand stores for APKs, links, settings, and session state.
- Protect admin routes with a route guard that checks session state and redirects unauthenticated users to `/admin-login`.
- Seed the app with curated demo content so the home page, search, filters, counters, and dashboard analytics are fully visible on first load.
- Keep all repository methods typed and side-effect aware so local persistence can later be replaced by HTTP requests without changing page components.
- Derive popular badges from a configurable threshold and keep counters synchronized when users view details, click external links, or trigger downloads.
