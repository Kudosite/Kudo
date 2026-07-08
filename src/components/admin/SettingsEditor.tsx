import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import { GlassPanel } from "@/components/common/GlassPanel";
import { InputField, TextareaField } from "@/components/admin/FormField";
import { fileToDataUrl } from "@/lib/file-utils";
import { settingsSchema, type SettingsValues } from "@/lib/validation";
import { useKudoStore } from "@/store/useKudoStore";

export function SettingsEditor() {
  const settings = useKudoStore((state) => state.settings);
  const updateSettings = useKudoStore((state) => state.updateSettings);
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    values: settings,
  });

  const onSubmit = handleSubmit((values) => updateSettings(values));

  return (
    <GlassPanel className="p-6">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">Settings</p>
        <h2 className="mt-2 font-display text-3xl text-white">Brand and admin controls</h2>
      </div>
      <form className="grid gap-4 xl:grid-cols-2" onSubmit={onSubmit}>
        <InputField label="Website Name" error={errors.siteName?.message} {...register("siteName")} />
        <InputField label="Contact Label" error={errors.contactLabel?.message} {...register("contactLabel")} />
        <InputField label="Contact Email" error={errors.contactEmail?.message} type="email" {...register("contactEmail")} />
        <InputField label="Popular Threshold" error={errors.popularThreshold?.message} type="number" {...register("popularThreshold", { valueAsNumber: true })} />
        <InputField label="Primary Color" error={errors.primaryColor?.message} type="color" {...register("primaryColor")} />
        <InputField label="Secondary Color" error={errors.secondaryColor?.message} type="color" {...register("secondaryColor")} />
        <InputField label="Admin Username" error={errors.adminUsername?.message} {...register("adminUsername")} />
        <InputField label="Admin Password" error={errors.adminPassword?.message} type="password" {...register("adminPassword")} />
        <div className="xl:col-span-2">
          <TextareaField label="Footer Text" error={errors.footerText?.message} {...register("footerText")} />
        </div>
        <div className="space-y-3">
          <InputField label="Logo URL" error={errors.logo?.message} {...register("logo")} />
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0c1120] px-4 py-4 text-sm text-white/70">
            <Upload className="size-4" />
            Upload logo
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setBusy(true);
                try {
                  setValue("logo", await fileToDataUrl(file), { shouldValidate: true });
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          {watch("logo") ? <img src={watch("logo")} alt="Logo preview" className="size-20 rounded-3xl object-cover" /> : null}
        </div>
        <div className="space-y-3">
          <InputField label="Favicon URL" error={errors.favicon?.message} {...register("favicon")} />
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0c1120] px-4 py-4 text-sm text-white/70">
            <Upload className="size-4" />
            Upload favicon
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setBusy(true);
                try {
                  setValue("favicon", await fileToDataUrl(file), { shouldValidate: true });
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          {watch("favicon") ? <img src={watch("favicon")} alt="Favicon preview" className="size-20 rounded-3xl object-cover" /> : null}
        </div>
        <div className="xl:col-span-2">
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {busy ? "Processing..." : "Save settings"}
          </button>
        </div>
      </form>
    </GlassPanel>
  );
}
