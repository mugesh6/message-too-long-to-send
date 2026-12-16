"use client";

import { useMemo, useRef, useState } from "react";
import { adminFetch } from "@/lib/cms/client";

type MediaFile = { name: string; size: number };

const KIND_LABEL: Record<string, string> = { jpg: "JPEG", png: "PNG", webp: "WebP", pdf: "PDF" };

function readableSize(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function MediaLibrary({
  initialFiles,
  canDelete,
}: {
  initialFiles: MediaFile[];
  canDelete: boolean;
}) {
  const [files, setFiles] = useState<MediaFile[]>(initialFiles);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState("");
  const [copied, setCopied] = useState("");
  const picker = useRef<HTMLInputElement>(null);

  const total = useMemo(() => files.reduce((sum, file) => sum + file.size, 0), [files]);

  async function refresh() {
    const result = await adminFetch<{ files: MediaFile[] }>("/api/admin/upload");
    if (result.ok) setFiles(result.data.files);
  }

  async function upload(incoming: FileList | null) {
    if (!incoming?.length) return;
    setError("");
    setNote("");
    setBusy("upload");
    let saved = 0;
    for (const file of Array.from(incoming)) {
      const body = new FormData();
      body.append("file", file);
      body.append("kind", file.type === "application/pdf" ? "pdf" : "image");
      const result = await adminFetch<{ url: string }>("/api/admin/upload", { method: "POST", body });
      if (result.ok) saved += 1;
      else setError(`${file.name}: ${result.error}`);
    }
    setBusy("");
    if (saved) setNote(`${saved} ${saved === 1 ? "file" : "files"} uploaded. New files appear first; change a section to use it.`);
    await refresh();
  }

  async function remove(name: string) {
    if (!window.confirm(`Delete ${name}? Any section still using it will show a broken image.`)) return;
    setError("");
    setNote("");
    setBusy(name);
    const result = await adminFetch(`/api/admin/upload?name=${encodeURIComponent(name)}`, { method: "DELETE" });
    setBusy("");
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setFiles((current) => current.filter((file) => file.name !== name));
    setNote(`${name} deleted.`);
  }

  async function copy(name: string) {
    try {
      await navigator.clipboard.writeText(`/api/media/${name}`);
      setCopied(name);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setError("The browser blocked the clipboard. Select the path and copy it by hand.");
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-ink">Photos and PDFs</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            {files.length} {files.length === 1 ? "file" : "files"} · {readableSize(total)}. Upload here to keep a library,
            or upload straight from any image field while editing a section.
          </p>
        </div>
        <div>
          <input
            ref={picker}
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            multiple
            className="sr-only"
            onChange={(event) => void upload(event.target.files)}
          />
          <button
            type="button"
            onClick={() => picker.current?.click()}
            disabled={busy === "upload"}
            className="min-h-11 rounded-xl bg-royal px-4 text-sm font-semibold text-white transition-colors hover:bg-royal-deep disabled:opacity-60"
          >
            {busy === "upload" ? "Uploading…" : "Upload files"}
          </button>
        </div>
      </div>

      {error ? (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
      {note ? (
        <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {note}
        </p>
      ) : null}

      {files.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
          <p className="text-sm text-muted">Nothing uploaded yet. Add a photo to use in a section.</p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {files.map((file) => {
            const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
            const isPdf = ext === "pdf";
            return (
              <li key={file.name} className="overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="grid h-36 place-items-center bg-paper">
                  {isPdf ? (
                    <span className="rounded-lg bg-royal/10 px-3 py-2 text-sm font-semibold text-royal">PDF</span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/api/media/${file.name}`}
                      alt={file.name}
                      loading="lazy"
                      className="h-36 w-full object-cover"
                    />
                  )}
                </div>
                <div className="p-3">
                  <p className="truncate text-sm font-medium text-ink" title={file.name}>
                    {file.name}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {KIND_LABEL[ext] ?? ext.toUpperCase()} · {readableSize(file.size)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void copy(file.name)}
                      className="min-h-11 rounded-lg border border-line px-3 text-xs font-semibold text-ink transition-colors hover:bg-paper"
                    >
                      {copied === file.name ? "Copied" : "Copy path"}
                    </button>
                    {canDelete ? (
                      <button
                        type="button"
                        onClick={() => void remove(file.name)}
                        disabled={busy === file.name}
                        className="min-h-11 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-700 transition-colors hover:bg-red-50 disabled:opacity-60"
                      >
                        {busy === file.name ? "Deleting…" : "Delete"}
                      </button>
                    ) : null}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {!canDelete ? (
        <p className="mt-4 text-xs text-muted">Only an administrator can delete a file.</p>
      ) : null}
    </div>
  );
}
