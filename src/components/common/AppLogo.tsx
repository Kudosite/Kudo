import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type AppLogoProps = {
  compact?: boolean;
  className?: string;
};

export function AppLogo({ compact = false, className }: AppLogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-[0_0_40px_rgba(79,124,255,0.2)] backdrop-blur-xl">
        <Sparkles className="size-5 text-[var(--color-primary)]" />
      </div>
      <div>
        <p className="font-display text-lg font-semibold tracking-[0.24em] text-white">
          {compact ? "KUDO" : "KUDO STUDIO"}
        </p>
        {!compact ? <p className="text-xs uppercase tracking-[0.32em] text-white/45">Premium discovery hub</p> : null}
      </div>
    </div>
  );
}
