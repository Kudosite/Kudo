import type { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BaseProps = {
  label: string;
  hint?: string;
  error?: string;
  children?: ReactNode;
};

type InputFieldProps = BaseProps & InputHTMLAttributes<HTMLInputElement>;
type TextareaFieldProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>;

export function InputField({ label, hint, error, className, children, ...props }: InputFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-white/75">{label}</span>
      {children ? (
        children
      ) : (
        <input
          {...props}
          className={cn(
            "w-full rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[var(--color-primary)]",
            className
          )}
        />
      )}
      {hint ? <p className="text-xs text-white/35">{hint}</p> : null}
      {error ? <p className="text-xs text-rose-300">{error}</p> : null}
    </label>
  );
}

export function TextareaField({ label, hint, error, className, ...props }: TextareaFieldProps) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-white/75">{label}</span>
      <textarea
        {...props}
        className={cn(
          "min-h-28 w-full rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[var(--color-primary)]",
          className
        )}
      />
      {hint ? <p className="text-xs text-white/35">{hint}</p> : null}
      {error ? <p className="text-xs text-rose-300">{error}</p> : null}
    </label>
  );
}
