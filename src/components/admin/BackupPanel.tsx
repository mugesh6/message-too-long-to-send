"use client";

import { useState } from "react";
import { adminFetch } from "@/lib/cms/client";

export default function BackupPanel({ canRestore }: { canRestore: boolean }) {
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function restore(file: File) {
    if (!window.confirm("Restoring replaces all content and uploaded files with the backup. Continue?")) return;
    setBusy(true);
    setMessage(null);
    try {
      const backup = JSON.parse(await file.text());
      const result = await adminFetch<{ restored: { collections: number; media: number } }>("/api/admin/backup", {
        method: "POST",
        body: JSON.stringify({ backup }),
      });
      if (!result.ok) {
        setMessage({ tone: "error", text: result.error });
        return;
      }
      setMessage({
        tone: "ok",
        text: `Restored ${result.data.restored.collections} sections and ${result.data.restored.media} files.`,
      });
    } catch {
      setMessage({ tone: "error", text: "That file is not a backup this dashboard can read." });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-ink">Backup and restore</h1>
      <p className="mt-1 max-w-2xl text-sm text-muted">
        The backup is one file holding every section of the website and every uploaded photo and PDF. Keep a copy
        somewhere safe each month.
      </p>

      {message && (
        <p
          role="status"
          className={`mt-3 rounded-lg px-3 py-2 text-sm ${
            message.tone === "ok" ? "bg-mint text-ink" : "bg-peach text-orange-deep"
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="mt-5 space-y-4">
        <div className="rounded-2xl border border-line bg-surface p-4">
          <h2 className="text-sm font-semibold text-ink">Download a backup</h2>
          <p className="mt-1 text-sm text-muted">Save the file to your phone or computer.</p>
          <a
            href="/api/admin/backup"
            className="mt-3 inline-block rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-ink"
          >
            Download backup
          </a>
        </div>

        {canRestore && (
          <div className="rounded-2xl border border-line bg-surface p-4">
            <h2 className="text-sm font-semibold text-ink">Restore from a backup</h2>
            <p className="mt-1 text-sm text-muted">
              This replaces the current content with the backup. Download a fresh backup first if you are unsure.
            </p>
            <input
              type="file"
              accept="application/json,.json"
              disabled={busy}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) void restore(file);
                event.target.value = "";
              }}
              className="mt-3 block w-full text-sm"
            />
            {busy && <p className="mt-2 text-sm text-muted">Restoring…</p>}
          </div>
        )}
      </div>
    </div>
  );
}
