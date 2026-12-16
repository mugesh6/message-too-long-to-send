import { promises as fs } from "node:fs";
import path from "node:path";
import {
  COLLECTIONS,
  CONTENT_DIR,
  MEDIA_DIR,
  ensureDataDirs,
  isCollection,
  readDoc,
  writeAtomic,
  type StoredDoc,
} from "./store";
import { detectType, listMedia } from "./media";
import { readUsers, restoreUsers, type User } from "./auth";
import { donationBackup, restoreDonations } from "../donations";
import { validateCollection } from "./validate";

export const BACKUP_FORMAT = "anandam-cms-backup";
export const BACKUP_VERSION = 2;

type BackupFile = {
  format: string;
  version: number;
  createdAt: string;
  collections: Record<string, StoredDoc>;
  users: User[];
  donations?: { version: number; nextNumber: number; records: unknown[] };
  media: { name: string; mime: string; data: string }[];
};

/** One JSON file with every collection, every uploaded photo or PDF, all donations and all administrator accounts, base64 encoded. */
export async function createBackup(): Promise<BackupFile> {
  const collections: Record<string, StoredDoc> = {};
  for (const name of COLLECTIONS) collections[name] = await readDoc(name);

  const media: BackupFile["media"] = [];
  for (const file of await listMedia()) {
    const contents = await fs.readFile(path.join(MEDIA_DIR, file.name)).catch(() => null);
    if (!contents) continue;
    const type = detectType(contents);
    if (!type) continue;
    media.push({ name: file.name, mime: type.mime, data: contents.toString("base64") });
  }

  const register = await donationBackup();

  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    createdAt: new Date().toISOString(),
    collections,
    users: await readUsers(),
    donations: { version: 1, nextNumber: register.nextNumber, records: register.records },
    media,
  };
}

export async function restoreBackup(
  raw: unknown,
  actor: string
): Promise<{ collections: number; media: number; donations: number; users: number }> {
  const payload = raw as Partial<BackupFile> | null;
  if (!payload || payload.format !== BACKUP_FORMAT) {
    throw new Error("That file is not an Anandam CMS backup.");
  }
  if (typeof payload.version !== "number" || payload.version > BACKUP_VERSION) {
    throw new Error("This backup was made by a newer version of the CMS.");
  }

  let collections = 0;
  const now = new Date().toISOString();
  for (const [name, doc] of Object.entries(payload.collections ?? {})) {
    if (!isCollection(name)) continue;
    const source = doc as StoredDoc;
    let published: unknown = null;
    let draft: unknown = null;
    try {
      published = source.published ? validateCollection(name, source.published) : null;
      draft = source.draft ? validateCollection(name, source.draft) : null;
    } catch {
      throw new Error(`The backup's content for “${name}” is not valid.`);
    }
    if (!published && !draft) continue;
    const next: StoredDoc = {
      version: 1,
      published,
      draft,
      updatedAt: now,
      updatedBy: actor,
      publishedAt: source.publishedAt ?? (published ? now : null),
    };
    await writeAtomic(path.join(CONTENT_DIR, `${name}.json`), JSON.stringify(next, null, 2));
    collections += 1;
  }

  let media = 0;
  await ensureDataDirs();
  for (const entry of payload.media ?? []) {
    if (!entry || typeof entry.name !== "string" || typeof entry.data !== "string") continue;
    if (entry.name !== path.basename(entry.name)) continue;
    const buffer = Buffer.from(entry.data, "base64");
    if (!detectType(buffer) || buffer.byteLength > 20 * 1024 * 1024) continue;
    await writeAtomic(path.join(MEDIA_DIR, entry.name), buffer);
    media += 1;
  }

  // Donations and administrator accounts travel with the backup, so a rebuild of
  // the server restores the full register and every login instead of an empty one.
  const users = payload.version >= 2 ? await restoreUsers(payload.users, actor) : 0;
  const donations = payload.version >= 2 ? await restoreDonations(payload.donations) : 0;

  return { collections, media, donations, users };
}
