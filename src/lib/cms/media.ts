import { promises as fs } from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { MEDIA_DIR, ensureDataDirs, writeAtomic } from "./store";

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const MAX_PDF_BYTES = 15 * 1024 * 1024;

const IMAGE_TYPES = [
  { ext: "jpg", mime: "image/jpeg" },
  { ext: "png", mime: "image/png" },
  { ext: "webp", mime: "image/webp" },
] as const;

const PDF_TYPE = { ext: "pdf", mime: "application/pdf" } as const;

export type MediaKind = "image" | "pdf";

function startsWith(buffer: Buffer, bytes: number[]) {
  return bytes.every((byte, index) => buffer[index] === byte);
}

/** Trust the file's own bytes, never the name or the browser's content type. */
export function detectType(buffer: Buffer): { ext: string; mime: string } | null {
  if (startsWith(buffer, [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) {
    return { ext: "png", mime: "image/png" };
  }
  if (startsWith(buffer, [0xff, 0xd8, 0xff])) {
    return { ext: "jpg", mime: "image/jpeg" };
  }
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return { ext: "webp", mime: "image/webp" };
  }
  if (buffer.subarray(0, 5).toString("ascii") === "%PDF-") {
    return { ext: "pdf", mime: "application/pdf" };
  }
  return null;
}

export async function saveMedia(
  buffer: Buffer,
  kind: MediaKind,
  originalName = ""
): Promise<{ name: string; url: string; mime: string; size: number }> {
  if (kind === "image" && buffer.byteLength > MAX_IMAGE_BYTES) {
    throw new Error("The image is larger than 8 MB. Please resize it first.");
  }
  if (kind === "pdf" && buffer.byteLength > MAX_PDF_BYTES) {
    throw new Error("The PDF is larger than 15 MB. Please compress it first.");
  }
  if (buffer.byteLength === 0) throw new Error("The uploaded file is empty.");

  const type = detectType(buffer);
  if (!type) throw new Error("That file is not a JPEG, PNG, WebP or PDF.");
  if (kind === "image" && !IMAGE_TYPES.some((entry) => entry.ext === type.ext)) {
    throw new Error("Please upload a JPEG, PNG or WebP image.");
  }
  if (kind === "pdf" && type.ext !== PDF_TYPE.ext) {
    throw new Error("Please upload a PDF file.");
  }

  await ensureDataDirs();
  const base = path
    .basename(originalName, path.extname(originalName))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const name = `${base || kind}-${crypto.randomBytes(8).toString("hex")}.${type.ext}`;
  await writeAtomic(path.join(MEDIA_DIR, name), buffer);
  return { name, url: `/api/media/${name}`, mime: type.mime, size: buffer.byteLength };
}

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  pdf: "application/pdf",
};

export function mediaMime(name: string) {
  return MIME_BY_EXT[path.extname(name).slice(1).toLowerCase()] ?? "application/octet-stream";
}

export async function readMedia(name: string): Promise<Buffer | null> {
  if (name !== path.basename(name) || !/^[a-z0-9][a-z0-9._-]*$/i.test(name)) return null;
  try {
    return await fs.readFile(path.join(MEDIA_DIR, name));
  } catch {
    return null;
  }
}

export async function deleteMedia(name: string): Promise<boolean> {
  if (name !== path.basename(name) || !/^[a-z0-9][a-z0-9._-]*$/i.test(name)) return false;
  try {
    await fs.unlink(path.join(MEDIA_DIR, name));
    return true;
  } catch {
    return false;
  }
}

export async function listMedia(): Promise<{ name: string; size: number }[]> {
  try {
    const entries = await fs.readdir(MEDIA_DIR);
    const files = await Promise.all(
      entries.map(async (name) => {
        try {
          const stat = await fs.stat(path.join(MEDIA_DIR, name));
          return stat.isFile() ? { name, size: stat.size } : null;
        } catch {
          return null;
        }
      })
    );
    return files.filter((entry): entry is { name: string; size: number } => entry !== null);
  } catch {
    return [];
  }
}
