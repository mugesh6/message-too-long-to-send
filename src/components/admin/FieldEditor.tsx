"use client";

import { useId, useRef, useState } from "react";
import type { Field } from "@/lib/cms/schema";
import { adminFetch } from "@/lib/cms/client";

type Props = {
  field: Field;
  value: unknown;
  onChange: (value: unknown) => void;
  depth?: number;
};

function asText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.join("\n");
  return String(value);
}

const inputClass =
  "mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm text-ink outline-none focus:border-royal";

export default function FieldEditor({ field, value, onChange, depth = 0 }: Props) {
  const id = useId();
  const label = (
    <span className="block text-sm font-medium text-ink">
      {field.label}
      {field.required && <span className="text-orange-deep"> *</span>}
    </span>
  );

  if (field.type === "text" || field.type === "url" || field.type === "date" || field.type === "number") {
    return (
      <div>
        <label htmlFor={id}>{label}</label>
        <input
          id={id}
          type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
          inputMode={field.type === "number" ? "numeric" : undefined}
          value={asText(value)}
          onChange={(event) => onChange(field.type === "number" ? Number(event.target.value) : event.target.value)}
          className={inputClass}
        />
        {field.help && <span className="mt-1 block text-xs text-muted">{field.help}</span>}
      </div>
    );
  }

  if (field.type === "textarea" || field.type === "lines") {
    return (
      <div>
        <label htmlFor={id}>{label}</label>
        <textarea
          id={id}
          rows={field.rows ?? 4}
          value={asText(value)}
          onChange={(event) =>
            onChange(
              field.type === "lines"
                ? event.target.value.split("\n").map((line) => line.replace(/\s+$/, ""))
                : event.target.value
            )
          }
          className={inputClass}
        />
        {field.help && <span className="mt-1 block text-xs text-muted">{field.help}</span>}
      </div>
    );
  }

  if (field.type === "select") {
    return (
      <div>
        <label htmlFor={id}>{label}</label>
        <select id={id} value={asText(value)} onChange={(event) => onChange(event.target.value)} className={inputClass}>
          {(field.options ?? []).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {field.help && <span className="mt-1 block text-xs text-muted">{field.help}</span>}
      </div>
    );
  }

  if (field.type === "image" || field.type === "pdf") {
    return <MediaField field={field} value={asText(value)} onChange={onChange} id={id} />;
  }

  if (field.type === "object") {
    const record = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
    return (
      <fieldset className="min-w-0 rounded-xl border border-line bg-paper/60 p-4">
        <legend className="px-2 text-sm font-semibold text-ink">{field.label}</legend>
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          {(field.fields ?? []).map((child) => (
            <div key={child.key} className={child.type === "textarea" || child.type === "list" || child.type === "object" ? "sm:col-span-2" : ""}>
              <FieldEditor
                field={child}
                value={record[child.key]}
                onChange={(next) => onChange({ ...record, [child.key]: next })}
                depth={depth + 1}
              />
            </div>
          ))}
        </div>
      </fieldset>
    );
  }

  // list
  const items = Array.isArray(value) ? value : [];
  return (
    <div className="rounded-xl border border-line bg-paper/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm font-semibold text-ink">{field.label}</span>
        <button
          type="button"
          onClick={() =>
            onChange([
              ...items,
              Object.fromEntries((field.fields ?? []).map((child) => [child.key, child.type === "number" ? 0 : ""])),
            ])
          }
          className="rounded-full border border-royal px-3 py-1 text-xs font-semibold text-royal hover:bg-royal hover:text-white"
        >
          + Add {field.itemLabel ?? "item"}
        </button>
      </div>

      {items.length === 0 && <p className="mt-3 text-sm text-muted">Nothing here yet.</p>}

      <div className="mt-3 space-y-4">
        {items.map((item, index) => {
          const record = item && typeof item === "object" ? (item as Record<string, unknown>) : {};
          const title =
            String(record.name ?? record.title ?? record.issue ?? record.label ?? record.caption ?? "") ||
            `${field.itemLabel ?? "Item"} ${index + 1}`;
          return (
            <ListItem
              key={index}
              title={title}
              index={index}
              count={items.length}
              fields={field.fields ?? []}
              record={record}
              onMove={(from, to) => {
                const next = [...items];
                [next[to], next[from]] = [next[from], next[to]];
                onChange(next);
              }}
              onRemove={() => onChange(items.filter((_, position) => position !== index))}
              onChangeField={(key, next) => {
                const copy = [...items];
                copy[index] = { ...record, [key]: next };
                onChange(copy);
              }}
              depth={depth}
            />
          );
        })}
      </div>
    </div>
  );
}

function MediaField({
  field,
  value,
  onChange,
  id,
}: {
  field: Field;
  value: string;
  onChange: (value: unknown) => void;
  id: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isPdf = field.type === "pdf";

  async function upload(file: File) {
    setError("");
    setBusy(true);
    const body = new FormData();
    body.append("file", file);
    body.append("kind", isPdf ? "pdf" : "image");
    const result = await adminFetch<{ url: string }>("/api/admin/upload", { method: "POST", body });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onChange(result.data.url);
  }

  return (
    <div>
      <label htmlFor={id}>
        <span className="block text-sm font-medium text-ink">{field.label}</span>
      </label>
      <div className="mt-1 flex flex-wrap items-center gap-3">
        {value ? (
          isPdf ? (
            <a href={value} target="_blank" rel="noreferrer" className="truncate text-sm font-medium text-royal underline">
              View the uploaded PDF
            </a>
          ) : (
            <img src={value} alt="" className="h-16 w-16 rounded-lg border border-line object-cover" />
          )
        ) : (
          <span className="text-xs text-muted">Nothing chosen yet.</span>
        )}
        <button
          type="button"
          onClick={() => input.current?.click()}
          disabled={busy}
          className="rounded-full border border-royal px-3 py-1.5 text-xs font-semibold text-royal hover:bg-royal hover:text-white disabled:opacity-60"
        >
          {busy ? "Uploading…" : value ? "Replace" : isPdf ? "Upload PDF" : "Upload photo"}
        </button>
        {value && (
          <button type="button" onClick={() => onChange("")} className="text-xs font-semibold text-orange-deep hover:underline">
            Remove
          </button>
        )}
      </div>
      <input
        ref={input}
        id={id}
        type="file"
        accept={isPdf ? "application/pdf" : "image/jpeg,image/png,image/webp"}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void upload(file);
          event.target.value = "";
        }}
      />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={isPdf ? "/api/media/example.pdf" : "/stock/example.jpg or /api/media/example.jpg"}
        className={inputClass}
        aria-label={`${field.label} address`}
      />
      {field.help && <span className="mt-1 block text-xs text-muted">{field.help}</span>}
      {error && <span className="mt-1 block text-xs font-medium text-orange-deep">{error}</span>}
    </div>
  );
}

function ListItem({
  title,
  index,
  count,
  fields,
  record,
  onMove,
  onRemove,
  onChangeField,
  depth,
}: {
  title: string;
  index: number;
  count: number;
  fields: Field[];
  record: Record<string, unknown>;
  onMove: (from: number, to: number) => void;
  onRemove: () => void;
  onChangeField: (key: string, next: unknown) => void;
  depth: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg border border-line bg-surface">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          className="min-w-0 flex-1 truncate text-left text-sm font-medium text-ink"
        >
          <span className="mr-1 text-muted">{open ? "▾" : "▸"}</span>
          {title}
        </button>
        <span className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            aria-label="Move up"
            disabled={index === 0}
            onClick={() => onMove(index, index - 1)}
            className="rounded px-2 py-1 text-xs text-muted hover:bg-line/40 disabled:opacity-30"
          >
            ↑
          </button>
          <button
            type="button"
            aria-label="Move down"
            disabled={index === count - 1}
            onClick={() => onMove(index, index + 1)}
            className="rounded px-2 py-1 text-xs text-muted hover:bg-line/40 disabled:opacity-30"
          >
            ↓
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="rounded px-2 py-1 text-xs font-semibold text-orange-deep hover:bg-peach"
          >
            Remove
          </button>
        </span>
      </div>

      {open && (
        <div className="grid gap-4 border-t border-line p-3 sm:grid-cols-2">
          {fields.map((child) => (
            <div
              key={child.key}
              className={
                child.type === "textarea" || child.type === "list" || child.type === "object" ? "sm:col-span-2" : ""
              }
            >
              <FieldEditor
                field={child}
                value={record[child.key]}
                onChange={(next) => onChangeField(child.key, next)}
                depth={depth + 1}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
