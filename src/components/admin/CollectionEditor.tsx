"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { CollectionSchema } from "@/lib/cms/schema";
import { adminFetch } from "@/lib/cms/client";
import { formatWhen } from "@/lib/cms/format";
import FieldEditor from "./FieldEditor";

type Payload = {
  schema: CollectionSchema;
  draft: unknown;
  published: unknown;
  defaults: unknown;
  updatedAt: string | null;
  updatedBy: string | null;
  publishedAt: string | null;
};

function clone<T>(value: T): T {
  return structuredClone(value);
}

export default function CollectionEditor({ name }: { name: string }) {
  const [payload, setPayload] = useState<Payload | null>(null);
  const [data, setData] = useState<unknown>(null);
  const [baseline, setBaseline] = useState<string>("");
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState("");

  const load = useCallback(async () => {
    const result = await adminFetch<Payload>(`/api/admin/content/${name}`);
    if (!result.ok) {
      setFailed(result.status === 401 ? "Your session has ended. Please sign in again." : result.error);
      return;
    }
    setFailed("");
    const current = result.data.draft ?? result.data.published ?? result.data.defaults;
    setPayload(result.data);
    setData(clone(current));
    setBaseline(JSON.stringify(current));
  }, [name]);

  useEffect(() => {
    void load();
  }, [load]);

  const dirty = useMemo(() => data !== null && JSON.stringify(data) !== baseline, [baseline, data]);

  const save = useCallback(async () => {
    if (data === null) return false;
    setBusy(true);
    const result = await adminFetch(`/api/admin/content/${name}`, { method: "PUT", body: JSON.stringify({ data }) });
    setBusy(false);
    if (!result.ok) {
      setMessage({ tone: "error", text: result.error });
      return false;
    }
    setBaseline(JSON.stringify(data));
    setMessage({ tone: "ok", text: "Draft saved. Publish it when you are ready for visitors to see it." });
    void load();
    return true;
  }, [data, load, name]);

  async function publish() {
    if (dirty) {
      const saved = await save();
      if (!saved) return;
    }
    setBusy(true);
    const result = await adminFetch(`/api/admin/content/${name}/publish`, {
      method: "POST",
      body: JSON.stringify({ action: "publish" }),
    });
    setBusy(false);
    if (!result.ok) {
      setMessage({ tone: "error", text: result.error });
      return;
    }
    setMessage({ tone: "ok", text: "Published. The website now shows this." });
    void load();
  }

  async function discard() {
    if (!window.confirm("Throw away the saved draft and go back to the published version?")) return;
    setBusy(true);
    const result = await adminFetch(`/api/admin/content/${name}/publish`, {
      method: "POST",
      body: JSON.stringify({ action: "discard" }),
    });
    setBusy(false);
    if (!result.ok) {
      setMessage({ tone: "error", text: result.error });
      return;
    }
    setMessage({ tone: "ok", text: "Draft discarded." });
    void load();
  }

  const preview = useCallback(async () => {
    if (dirty) await save();
    window.open(`/api/admin/preview?to=${encodeURIComponent(payload?.schema.previewPath ?? "/")}`, "_blank", "noopener");
  }, [dirty, payload, save]);

  if (failed) {
    return (
      <div className="rounded-xl border border-line bg-surface p-6">
        <p className="text-sm font-medium text-orange-deep">{failed}</p>
        <button onClick={() => void load()} className="mt-3 rounded-full border border-royal px-4 py-1.5 text-sm font-semibold text-royal">
          Try again
        </button>
      </div>
    );
  }

  if (!payload || data === null) {
    return <p className="text-sm text-muted">Loading…</p>;
  }

  const schema = payload.schema;
  const status = payload.draft ? "Unpublished draft" : payload.published ? "Published" : "Showing the site's original text";

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-ink">{schema.title}</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">{schema.description}</p>
        </div>
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            payload.draft ? "bg-peach text-ink" : payload.published ? "bg-mint text-ink" : "bg-line/50 text-ink"
          }`}
        >
          {status}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          onClick={() => void save()}
          disabled={busy || !dirty}
          className="rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-ink disabled:opacity-50"
        >
          {busy ? "Saving…" : dirty ? "Save draft" : "Saved"}
        </button>
        <button
          onClick={() => void publish()}
          disabled={busy}
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-royal disabled:opacity-50"
        >
          Publish
        </button>
        <button
          onClick={() => void preview()}
          className="rounded-full border border-royal px-4 py-2 text-sm font-semibold text-royal hover:bg-royal hover:text-white"
        >
          Preview
        </button>
        {Boolean(payload.draft) && (
          <button
            onClick={() => void discard()}
            disabled={busy}
            className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-muted hover:border-orange-deep hover:text-orange-deep disabled:opacity-50"
          >
            Discard draft
          </button>
        )}
      </div>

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

      <p className="mt-2 text-xs text-muted">
        {payload.publishedAt
          ? `Last published ${formatWhen(payload.publishedAt)}${payload.updatedBy ? ` by ${payload.updatedBy}` : ""}.`
          : "This section still uses the text written into the website; publish once to take it over."}
      </p>

      <div className="mt-6 min-w-0 space-y-5 overflow-hidden rounded-2xl border border-line bg-surface p-4 sm:p-6">
        {schema.kind === "list" ? (
          <FieldEditor
            field={{
              key: "items",
              label: `${schema.title} (${Array.isArray(data) ? data.length : 0})`,
              type: "list",
              itemLabel: schema.singular,
              fields: schema.fields,
            }}
            value={data}
            onChange={setData}
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {schema.fields.map((field) => (
              <div
                key={field.key}
                className={
                  field.type === "textarea" || field.type === "list" || field.type === "object" ? "sm:col-span-2" : ""
                }
              >
                <FieldEditor
                  field={field}
                  value={(data as Record<string, unknown>)[field.key]}
                  onChange={(next) =>
                    setData((previous: unknown) => ({ ...(previous as Record<string, unknown>), [field.key]: next }))
                  }
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {dirty && <p className="mt-3 text-sm text-orange-deep">You have unsaved changes.</p>}
    </div>
  );
}
