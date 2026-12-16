import { initiatives } from "@/content/initiatives";
import { schemaFor, type Field } from "./schema";

const LIMITS = {
  text: 500,
  textarea: 5000,
  lines: 40000,
  url: 2000,
  date: 10,
  items: 200,
  listItems: 60,
};

class ValidationError extends Error {}

function fail(message: string): never {
  throw new ValidationError(message);
}

function asString(field: Field, value: unknown, limit: number): string {
  if (value === undefined || value === null) return "";
  if (typeof value !== "string") return String(value).slice(0, limit).trim();
  return value.slice(0, limit).trim();
}

function lines(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value
      .filter((entry): entry is string => typeof entry === "string")
      .map((entry) => entry.trim())
      .filter(Boolean)
      .slice(0, 40);
  }
  if (typeof value !== "string") return [];
  return value
    .split(/\r?\n/)
    .map((entry) => entry.trim())
    .filter(Boolean)
    .slice(0, 40);
}

function checkMediaUrl(field: Field, value: string) {
  if (!value) return "";
  if (value.length > LIMITS.url) fail(`${field.label} is too long.`);
  if (value.includes("..")) fail(`${field.label} has an invalid path.`);
  if (!/^(\/(api\/media|stock|generated|brand)\/[A-Za-z0-9._/-]+|https?:\/\/[^\s]+)$/.test(value)) {
    fail(`${field.label} must be an uploaded file or a web address.`);
  }
  return value;
}

function cleanField(field: Field, value: unknown): unknown {
  switch (field.type) {
    case "text":
    case "textarea": {
      const limit = field.type === "text" ? LIMITS.text : LIMITS.textarea;
      const text = asString(field, value, limit);
      if (field.required && !text) fail(`${field.label} is required.`);
      return text;
    }
    case "url": {
      const text = asString(field, value, LIMITS.url);
      if (field.required && !text) fail(`${field.label} is required.`);
      if (text && !/^(\/|https?:\/\/|mailto:|tel:)/.test(text)) fail(`${field.label} must be a link.`);
      return text;
    }
    case "lines": {
      const result = lines(value);
      if (field.required && result.length === 0) fail(`${field.label} is required.`);
      return result;
    }
    case "number": {
      const num = typeof value === "number" ? value : Number(String(value ?? "").replace(/,/g, ""));
      if (!Number.isFinite(num) || num < 0 || num > 1_000_000_000) fail(`${field.label} must be a number.`);
      if (field.required && num === 0) fail(`${field.label} is required.`);
      return Math.round(num);
    }
    case "date": {
      const text = asString(field, value, LIMITS.date);
      if (!text) return "";
      if (!/^\d{4}-\d{2}-\d{2}$/.test(text) || Number.isNaN(Date.parse(text))) fail(`${field.label} must be a date.`);
      return text;
    }
    case "image":
    case "pdf": {
      const text = asString(field, value, LIMITS.url);
      const checked = checkMediaUrl(field, text);
      if (field.required && !checked) fail(`${field.label} is required.`);
      if (field.type === "pdf" && checked && !/\.pdf($|\?)/i.test(checked)) fail(`${field.label} must be a PDF.`);
      return checked;
    }
    case "select": {
      const options = field.options ?? [];
      const text = asString(field, value, 80);
      if (!text) return options[0]?.value ?? "";
      if (!options.some((option) => option.value === text)) fail(`${field.label} has an unknown value.`);
      return text;
    }
    case "object": {
      const source = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
      const result: Record<string, unknown> = {};
      for (const child of field.fields ?? []) result[child.key] = cleanField(child, source[child.key]);
      return result;
    }
    case "list": {
      const source = Array.isArray(value) ? value : [];
      if (source.length > LIMITS.listItems) fail(`${field.label} has too many entries.`);
      return source.map((entry) => {
        const record = entry && typeof entry === "object" ? (entry as Record<string, unknown>) : {};
        const result: Record<string, unknown> = {};
        for (const child of field.fields ?? []) result[child.key] = cleanField(child, record[child.key]);
        return result;
      });
    }
    default:
      return "";
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 60)
    .replace(/^-+|-+$/g, "");
}

function uniqueSlug(base: string, used: Set<string>) {
  const root = base || "item";
  let candidate = root;
  let index = 2;
  while (used.has(candidate)) {
    candidate = `${root}-${index}`;
    index += 1;
  }
  used.add(candidate);
  return candidate;
}

/** Clean the payload against the collection's schema and add the keys the site needs. */
export function validateCollection(name: string, input: unknown): unknown {
  const schema = schemaFor(name);
  if (!schema) fail("Unknown collection.");

  try {
    if (schema.kind === "list") {
      if (!Array.isArray(input)) fail("The content must be a list.");
      if (input.length > LIMITS.items) fail("That is too many entries.");
      const items = input.map((entry) => {
        const record = entry && typeof entry === "object" ? (entry as Record<string, unknown>) : {};
        const result: Record<string, unknown> = {};
        for (const field of schema.fields) result[field.key] = cleanField(field, record[field.key]);
        if (name === "initiatives" && typeof record.slug === "string") result.slug = record.slug;
        return result;
      });

      if (name === "news") {
        const used = new Set<string>();
        for (const item of items) {
          const title = String(item.title ?? "");
          item.slug = uniqueSlug(slugify(title), used);
        }
      }
      if (name === "newsletters") {
        const used = new Set<string>();
        for (const item of items) {
          const base = slugify(String(item.period || item.issue || item.title || ""));
          item.slug = uniqueSlug(base, used);
        }
      }
      if (name === "initiatives") {
        const known = new Set(initiatives.map((entry) => entry.slug));
        const seen = new Set<string>();
        for (const item of items) {
          const slug = String(item.slug ?? "");
          if (!known.has(slug)) fail("Unknown initiative. Initiatives are fixed; edit the existing ones.");
          if (seen.has(slug)) fail("An initiative appears twice.");
          seen.add(slug);
          const quote = item.quote as Record<string, unknown> | undefined;
          if (quote && !String(quote.text ?? "").trim()) item.quote = null;
        }
      }
      return items;
    }

    const record = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
    const result: Record<string, unknown> = {};
    for (const field of schema.fields) result[field.key] = cleanField(field, record[field.key]);
    return result;
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    fail("The content could not be read.");
  }
}

export { ValidationError };
