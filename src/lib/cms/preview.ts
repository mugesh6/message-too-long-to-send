import { cookies } from "next/headers";
import { currentUser } from "./auth";

export const PREVIEW_COOKIE = "anandam_preview";

/**
 * Staff can look at the unpublished draft on the real pages by opening
 * /api/admin/preview?to=/... — the cookie only counts while they are signed in.
 */
export async function isPreview(): Promise<boolean> {
  let jar: Awaited<ReturnType<typeof cookies>>;
  try {
    jar = await cookies();
  } catch {
    // No request scope means nobody is signed in, so there is no draft to show.
    return false;
  }
  if (jar.get(PREVIEW_COOKIE)?.value !== "1") return false;
  return (await currentUser()) !== null;
}
