import type { PropsWithChildren } from "react";
import { Link } from "react-router-dom";
import { AppLogo } from "@/components/common/AppLogo";
import { GlassPanel } from "@/components/common/GlassPanel";
import { useKudoStore } from "@/store/useKudoStore";

export function PublicLayout({ children }: PropsWithChildren) {
  const settings = useKudoStore((state) => state.settings);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#06070d] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,124,255,0.28),transparent_28%),radial-gradient(circle_at_top_right,rgba(156,77,255,0.22),transparent_30%),linear-gradient(180deg,#06070d_0%,#090b14_45%,#05060d_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:96px_96px] opacity-25" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-10 pt-4 sm:px-6 lg:px-8">
        <GlassPanel className="sticky top-4 z-30 mb-8 flex items-center justify-between gap-4 px-5 py-4">
          <Link to="/">
            <AppLogo />
          </Link>
          <div className="hidden items-center gap-6 text-sm text-white/60 md:flex">
            <a href="#discover" className="transition hover:text-white">
              Discover
            </a>
            <a href="#categories" className="transition hover:text-white">
              Categories
            </a>
            <a href="#latest" className="transition hover:text-white">
              Latest
            </a>
          </div>
        </GlassPanel>
        <main className="flex-1">{children}</main>
        <footer className="mt-10 flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{settings.footerText}</p>
          <p>
            {settings.contactLabel}:{" "}
            <a className="text-white/70 transition hover:text-white" href={`mailto:${settings.contactEmail}`}>
              {settings.contactEmail}
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
