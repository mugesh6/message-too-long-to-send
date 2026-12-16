import { NextResponse } from "next/server";
import { mediaMime, readMedia } from "@/lib/cms/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path: parts } = await params;
  if (!parts || parts.length !== 1) return new NextResponse("Not found", { status: 404 });

  const name = parts[0];
  const contents = await readMedia(name);
  if (!contents) return new NextResponse("Not found", { status: 404 });

  return new NextResponse(new Uint8Array(contents), {
    headers: {
      "content-type": mediaMime(name),
      "content-length": String(contents.byteLength),
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
    },
  });
}
