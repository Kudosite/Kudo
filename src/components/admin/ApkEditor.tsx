import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import { GlassPanel } from "@/components/common/GlassPanel";
import { InputField, TextareaField } from "@/components/admin/FormField";
import { filesToDataUrls, fileToDataUrl } from "@/lib/file-utils";
import { apkSchema, type ApkValues } from "@/lib/validation";
import { useKudoStore } from "@/store/useKudoStore";
import type { ApkItem } from "@/types/kudo";

type ApkEditorProps = {
  editing?: ApkItem | null;
  onFinishEdit: () => void;
};

const emptyValues: ApkValues = {
  name: "",
  icon: "",
  version: "",
  sizeLabel: "",
  sizeInMb: 0,
  description: "",
  developer: "",
  category: "APK Downloads",
  androidVersion: "",
  changelogText: "",
  apkFileName: "",
  downloadUrl: "",
  screenshots: [],
  featured: false,
  latest: true,
};

export function ApkEditor({ editing, onFinishEdit }: ApkEditorProps) {
  const categories = useKudoStore((state) => state.settings.categories);
  const saveApk = useKudoStore((state) => state.saveApk);
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ApkValues>({
    resolver: zodResolver(apkSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!editing) {
      reset(emptyValues);
      return;
    }

    reset({
      name: editing.name,
      icon: editing.icon,
      version: editing.version,
      sizeLabel: editing.sizeLabel,
      sizeInMb: editing.sizeInMb,
      description: editing.description,
      developer: editing.developer,
      category: editing.category,
      androidVersion: editing.androidVersion,
      changelogText: editing.changelog.join("\n"),
      apkFileName: editing.apkFileName,
      downloadUrl: editing.downloadUrl,
      screenshots: editing.screenshots,
      featured: editing.featured,
      latest: editing.latest,
    });
  }, [editing, reset]);

  const onSubmit = handleSubmit((values) => {
    saveApk({
      id: editing?.id,
      name: values.name,
      icon: values.icon,
      version: values.version,
      sizeLabel: values.sizeLabel,
      sizeInMb: values.sizeInMb,
      description: values.description,
      developer: values.developer,
      category: values.category,
      androidVersion: values.androidVersion,
      changelog: values.changelogText
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
      screenshots: values.screenshots,
      featured: values.featured,
      latest: values.latest,
      apkFileName: values.apkFileName,
      downloadUrl: values.downloadUrl,
    });
    reset(emptyValues);
    onFinishEdit();
  });

  return (
    <GlassPanel className="p-6">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">APK upload system</p>
        <h2 className="mt-2 font-display text-3xl text-white">{editing ? "Edit APK" : "Upload APK"}</h2>
      </div>
      <form className="grid gap-4 xl:grid-cols-2" onSubmit={onSubmit}>
        <InputField label="App Name" error={errors.name?.message} placeholder="Nova Drive" {...register("name")} />
        <InputField label="Version" error={errors.version?.message} placeholder="4.8.2" {...register("version")} />
        <InputField label="Size Label" error={errors.sizeLabel?.message} placeholder="82 MB" {...register("sizeLabel")} />
        <InputField
          label="Size In MB"
          error={errors.sizeInMb?.message}
          placeholder="82"
          type="number"
          step="0.1"
          {...register("sizeInMb", { valueAsNumber: true })}
        />
        <InputField label="Developer" error={errors.developer?.message} placeholder="Kudo Labs" {...register("developer")} />
        <InputField
          label="Android Version"
          error={errors.androidVersion?.message}
          placeholder="Android 9+"
          {...register("androidVersion")}
        />
        <InputField label="Category" error={errors.category?.message}>
          <select
            {...register("category")}
            className="w-full rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3 text-sm text-white outline-none focus:border-[var(--color-primary)]"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </InputField>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3">
            <input type="checkbox" className="size-4" {...register("featured")} />
            <span className="text-sm text-white/75">Featured</span>
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3">
            <input type="checkbox" className="size-4" {...register("latest")} />
            <span className="text-sm text-white/75">Latest</span>
          </label>
        </div>
        <div className="xl:col-span-2">
          <TextareaField
            label="Description"
            error={errors.description?.message}
            placeholder="Describe the app, standout features, and ideal use cases."
            {...register("description")}
          />
        </div>
        <div className="xl:col-span-2">
          <TextareaField
            label="Changelog"
            error={errors.changelogText?.message}
            placeholder={"Improved transfer speeds\nAdded smart cleanup\nRefined dark UI"}
            {...register("changelogText")}
          />
        </div>
        <div className="space-y-3 xl:col-span-2">
          <InputField label="Icon/Image URL" error={errors.icon?.message} placeholder="Paste an image URL or upload below" {...register("icon")} />
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0c1120] px-4 py-4 text-sm text-white/70">
            <Upload className="size-4" />
            Upload icon/image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setBusy(true);
                try {
                  setValue("icon", await fileToDataUrl(file), { shouldValidate: true });
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
        </div>
        <div className="space-y-3 xl:col-span-2">
          <InputField label="APK File Name" error={errors.apkFileName?.message} placeholder="nova-drive-v4.8.2.apk" {...register("apkFileName")} />
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0c1120] px-4 py-4 text-sm text-white/70">
            <Upload className="size-4" />
            Upload APK file
            <input
              type="file"
              accept=".apk,application/vnd.android.package-archive"
              className="hidden"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setBusy(true);
                try {
                  setValue("apkFileName", file.name, { shouldValidate: true });
                  setValue("downloadUrl", await fileToDataUrl(file), { shouldValidate: true });
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          {errors.downloadUrl?.message ? <p className="text-xs text-rose-300">{errors.downloadUrl.message}</p> : null}
        </div>
        <div className="space-y-3 xl:col-span-2">
          <label className="block text-sm text-white/75">Screenshot Gallery</label>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0c1120] px-4 py-4 text-sm text-white/70">
            <Upload className="size-4" />
            Upload screenshots
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={async (event) => {
                if (!event.target.files?.length) return;
                setBusy(true);
                try {
                  setValue("screenshots", await filesToDataUrls(event.target.files), { shouldValidate: true });
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          {errors.screenshots?.message ? <p className="text-xs text-rose-300">{errors.screenshots.message}</p> : null}
          <div className="grid gap-3 sm:grid-cols-3">
            {watch("screenshots").map((shot) => (
              <img key={shot} src={shot} alt="APK preview" className="aspect-[9/16] w-full rounded-2xl object-cover" />
            ))}
          </div>
        </div>
        <div className="xl:col-span-2 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {busy ? "Processing..." : editing ? "Update APK" : "Save APK"}
          </button>
          <button
            type="button"
            onClick={() => {
              reset(emptyValues);
              onFinishEdit();
            }}
            className="rounded-full bg-white/8 px-6 py-3 text-sm text-white/75 transition hover:bg-white/12"
          >
            Clear form
          </button>
        </div>
      </form>
    </GlassPanel>
  );
}
