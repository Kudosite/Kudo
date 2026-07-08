import { BarChart3, Boxes, Globe, Home, LogOut, Menu, Settings, Shield, Users, Wrench } from "lucide-react";
import { useState, type PropsWithChildren } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { AppLogo } from "@/components/common/AppLogo";
import { GlassPanel } from "@/components/common/GlassPanel";
import { useKudoStore } from "@/store/useKudoStore";

const items = [
  { to: "/admin/overview", label: "Overview", icon: Home },
  { to: "/admin/apks", label: "Upload APK", icon: Boxes },
  { to: "/admin/links", label: "Upload Website Link", icon: Globe },
  { to: "/admin/categories", label: "Categories", icon: Wrench },
  { to: "/admin/statistics", label: "Statistics", icon: BarChart3 },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

export function DashboardShell({ children }: PropsWithChildren) {
  const navigate = useNavigate();
  const logout = useKudoStore((state) => state.logout);
  const session = useKudoStore((state) => state.session);
  const [open, setOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#05070d] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,124,255,0.22),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(156,77,255,0.18),transparent_28%)]" />
      <div className="relative z-10 mx-auto flex max-w-7xl gap-6 px-4 py-5 sm:px-6 lg:px-8">
        <aside className={`${open ? "translate-x-0" : "-translate-x-full"} fixed inset-y-4 left-4 z-40 w-72 transition md:static md:translate-x-0`}>
          <GlassPanel className="flex h-full flex-col p-4">
            <div className="mb-6 flex items-center justify-between">
              <AppLogo compact />
              <button type="button" className="rounded-full bg-white/10 p-2 md:hidden" onClick={() => setOpen(false)}>
                <Menu className="size-4" />
              </button>
            </div>
            <div className="space-y-2">
              {items.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                      isActive
                        ? "bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] text-white"
                        : "text-white/60 hover:bg-white/8 hover:text-white"
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  <Icon className="size-4" />
                  {label}
                </NavLink>
              ))}
            </div>
            <div className="mt-auto rounded-[24px] border border-white/10 bg-black/20 p-4">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-white/8">
                  <Shield className="size-5 text-[var(--color-primary)]" />
                </div>
                <div>
                  <p className="font-display text-lg text-white">{session.username || "Admin"}</p>
                  <p className="text-xs uppercase tracking-[0.25em] text-white/35">Protected session</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate("/kudo-admin-access");
                }}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-white/8 px-4 py-3 text-sm text-white transition hover:bg-white/12"
              >
                <LogOut className="size-4" />
                Logout
              </button>
            </div>
          </GlassPanel>
        </aside>
        {open ? <button type="button" className="fixed inset-0 z-30 bg-black/60 md:hidden" onClick={() => setOpen(false)} /> : null}
        <div className="flex-1 space-y-6">
          <GlassPanel className="flex items-center justify-between gap-4 px-5 py-4 md:hidden">
            <AppLogo compact />
            <button type="button" className="rounded-full bg-white/10 p-2" onClick={() => setOpen(true)}>
              <Menu className="size-4" />
            </button>
          </GlassPanel>
          {children}
        </div>
      </div>
    </div>
  );
}
