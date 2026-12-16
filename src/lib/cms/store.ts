import { promises as fs } from "node:fs";
import { existsSync } from "node:fs";
import crypto from "node:crypto";
import os from "node:os";
import path from "node:path";

/**
 * Where content, uploaded photos, accounts and donations live. It must sit outside
 * the application folder, because Hostinger replaces that folder on every deploy:
 * a fresh ZIP or build must never be able to wipe the Trust's data.
 *
 * Order of preference:
 *  1. ANANDAM_DATA_DIR — set this in the Hostinger panel, e.g. /home/uXXXX/domains/example.com/anandam-data
 *  2. <home>/anandam-data — Hostinger's home directory survives redeploys
 *  3. <app>/.data — only for a developer's existing local folder
 */
function defaultDataDir(): string {
  const home = process.env.HOME?.trim() || os.homedir();
  if (!home) return path.join(process.cwd(), ".data");

  const persistent = path.join(home, "anandam-data");
  if (existsSync(persistent)) return persistent;

  const local = path.join(process.cwd(), ".data");
  return existsSync(local) ? local : persistent;
}

export const DATA_DIR = process.env.ANANDAM_DATA_DIR?.trim()
  ? path.resolve(process.env.ANANDAM_DATA_DIR.trim())
  : defaultDataDir();

export const CONTENT_DIR = path.join(DATA_DIR, "content");
export const MEDIA_DIR = path.join(DATA_DIR, "media");

export type StoredDoc<T = unknown> = {
  version: 1;
  draft: T | null;
  published: T | null;
  updatedAt: string | null;
  updatedBy: string | null;
  publishedAt: string | null;
};

export const COLLECTIONS = [
  "site",
  "hero",
  "stats",
  "trustees",
  "initiatives",
  "gallery",
  "news",
  "newsletters",
  "mission",
  "timeline",
  "donations",
] as const;

export type CollectionName = (typeof COLLECTIONS)[number];

export function isCollection(name: string): name is CollectionName {
  return (COLLECTIONS as readonly string[]).includes(name);
}

function safeName(name: string) {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Invalid collection name: ${name}`);
  return name;
}

async function ensureDir(dir: string) {
  await fs.mkdir(dir, { recursive: true, mode: 0o750 });
}

export async function ensureDataDirs() {
  await ensureDir(DATA_DIR);
  await ensureDir(CONTENT_DIR);
  await ensureDir(MEDIA_DIR);
}

function docPath(name: CollectionName) {
  return path.join(CONTENT_DIR, `${safeName(name)}.json`);
}

function emptyDoc<T>(): StoredDoc<T> {
  return { version: 1, draft: null, published: null, updatedAt: null, updatedBy: null, publishedAt: null };
}

export async function readDoc<T = unknown>(name: CollectionName): Promise<StoredDoc<T>> {
  try {
    const raw = await fs.readFile(docPath(name), "utf8");
    const parsed = JSON.parse(raw) as Partial<StoredDoc<T>>;
    return {
      version: 1,
      draft: (parsed.draft ?? null) as T | null,
      published: (parsed.published ?? null) as T | null,
      updatedAt: parsed.updatedAt ?? null,
      updatedBy: parsed.updatedBy ?? null,
      publishedAt: parsed.publishedAt ?? null,
    };
  } catch {
    return emptyDoc<T>();
  }
}

/** Write to a temporary file in the same folder, then rename: a crash never leaves half a file. */
export async function writeAtomic(file: string, contents: string | Buffer) {
  await ensureDir(path.dirname(file));
  const tmp = `${file}.${crypto.randomUUID()}.tmp`;
  await fs.writeFile(tmp, contents, { mode: 0o640 });
  await fs.rename(tmp, file);
}

async function writeDoc<T>(name: CollectionName, doc: StoredDoc<T>) {
  await writeAtomic(docPath(name), JSON.stringify(doc, null, 2));
}

export async function saveDraft<T>(name: CollectionName, data: T, user: string): Promise<StoredDoc<T>> {
  const doc = await readDoc<T>(name);
  doc.draft = data;
  doc.updatedAt = new Date().toISOString();
  doc.updatedBy = user;
  await writeDoc(name, doc);
  return doc;
}

export async function publishDraft<T>(name: CollectionName, user: string): Promise<StoredDoc<T>> {
  const doc = await readDoc<T>(name);
  if (doc.draft !== null) {
    doc.published = doc.draft;
    doc.draft = null;
    doc.publishedAt = new Date().toISOString();
    doc.updatedAt = doc.publishedAt;
    doc.updatedBy = user;
    await writeDoc(name, doc);
  }
  return doc;
}

export async function discardDraft<T>(name: CollectionName, user: string): Promise<StoredDoc<T>> {
  const doc = await readDoc<T>(name);
  doc.draft = null;
  doc.updatedAt = new Date().toISOString();
  doc.updatedBy = user;
  await writeDoc(name, doc);
  return doc;
}

export async function writePublished<T>(name: CollectionName, data: T, user: string): Promise<StoredDoc<T>> {
  const now = new Date().toISOString();
  const doc: StoredDoc<T> = {
    version: 1,
    draft: null,
    published: data,
    updatedAt: now,
    updatedBy: user,
    publishedAt: now,
  };
  await writeDoc(name, doc);
  return doc;
}
