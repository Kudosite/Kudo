import { GlassPanel } from "@/components/common/GlassPanel";

export default function Users() {
  return (
    <GlassPanel className="p-6">
      <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-secondary)]">Users</p>
      <h1 className="mt-2 font-display text-4xl text-white">Future user module</h1>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-white/60">
        This optional section is prepared for future role management, member analytics, and permission controls once a backend is added.
      </p>
    </GlassPanel>
  );
}
