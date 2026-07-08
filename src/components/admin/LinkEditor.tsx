import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Upload } from "lucide-react";
import { GlassPanel } from "@/components/common/GlassPanel";
import { InputField, TextareaField } from "@/components/admin/FormField";
import { fileToDataUrl } from "@/lib/file-utils";
import { linkSchema, type LinkValues } from "@/lib/validation";
import { useKudoStore } from "@/store/useKudoStore";
import type { WebsiteLinkItem } from "@/types/kudo";

type LinkEditorProps = {
  editing?: WebsiteLinkItem | null;
  onFinishEdit: () => void;
};

const emptyValues: LinkValues = {
  title: "",
  url: "",
  thumbnail: "",
  description: "",
  category: "Website Links",
  tagsText: "",
  featured: false,
  latest: true,
};

export function LinkEditor({ editing, onFinishEdit }: LinkEditorProps) {
  const categories = useKudoStore((state) => state.settings.categories);
  const saveLink = useKudoStore((state) => state.saveLink);
  const [busy, setBusy] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<LinkValues>({
    resolver: zodResolver(linkSchema),
    defaultValues: emptyValues,
  });

  useEffect(() => {
    if (!editing) {
      reset(emptyValues);
      return;
    }

    reset({
      title: editing.title,
      url: editing.url,
      thumbnail: editing.thumbnail,
      description: editing.description,
      category: editing.category,
      tagsText: editing.tags.join(", "),
      featured: editing.featured,
      latest: editing.latest,
    });
  }, [editing, reset]);

  const onSubmit = handleSubmit((values) => {
    saveLink({
      id: editing?.id,
      title: values.title,
      url: values.url,
      thumbnail: values.thumbnail,
      description: values.description,
      category: values.category,
      tags: values.tagsText
        .split(",")
        .map((part) => part.trim())
        .filter(Boolean),
      featured: values.featured,
      latest: values.latest,
    });
    reset(emptyValues);
    onFinishEdit();
  });

  return (
    <GlassPanel className="p-6">
      <div className="mb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--color-secondary)]">Website link upload</p>
        <h2 className="mt-2 font-display text-3xl text-white">{editing ? "Edit Website Link" : "Upload Website Link"}</h2>
      </div>
      <form className="grid gap-4 xl:grid-cols-2" onSubmit={onSubmit}>
        <InputField label="Website Title" error={errors.title?.message} placeholder="Pulse Tools" {...register("title")} />
        <InputField label="Website URL" error={errors.url?.message} placeholder="https://example.com" {...register("url")} />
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
        <InputField label="Tags" hint="Comma separated values" error={errors.tagsText?.message} placeholder="developer, dashboard, analytics" {...register("tagsText")} />
        <div className="xl:col-span-2">
          <TextareaField
            label="Description"
            error={errors.description?.message}
            placeholder="Describe what makes this website useful."
            {...register("description")}
          />
        </div>
        <div className="space-y-3 xl:col-span-2">
          <InputField label="Thumbnail URL" error={errors.thumbnail?.message} placeholder="Paste an image URL or upload below" {...register("thumbnail")} />
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#0c1120] px-4 py-4 text-sm text-white/70">
            <Upload className="size-4" />
            Upload thumbnail
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (event) => {
                const file = event.target.files?.[0];
                if (!file) return;
                setBusy(true);
                try {
                  setValue("thumbnail", await fileToDataUrl(file), { shouldValidate: true });
                } finally {
                  setBusy(false);
                }
              }}
            />
          </label>
          {watch("thumbnail") ? (
            <img src={watch("thumbnail")} alt="Website preview" className="aspect-[16/9] w-full rounded-2xl object-cover" />
          ) : null}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:col-span-2">
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3">
            <input type="checkbox" className="size-4" {...register("featured")} />
            <span className="text-sm text-white/75">Featured</span>
          </label>
          <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0c1120] px-4 py-3">
            <input type="checkbox" className="size-4" {...register("latest")} />
            <span className="text-sm text-white/75">Latest</span>
          </label>
        </div>
        <div className="xl:col-span-2 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-[linear-gradient(135deg,var(--color-primary),var(--color-secondary))] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {busy ? "Processing..." : editing ? "Update Link" : "Save Website Link"}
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
