import {
  defaultDonations,
  defaultGallery,
  defaultHero,
  defaultInitiatives,
  defaultMission,
  defaultNews,
  defaultNewsletters,
  defaultSite,
  defaultStats,
  defaultTimeline,
  defaultTrustees,
} from "@/lib/cms/defaults";
import { editor, isResponse, guard, fail, ok } from "@/lib/cms/http";
import { schemaFor } from "@/lib/cms/schema";
import { readDoc, saveDraft, type CollectionName } from "@/lib/cms/store";
import { validateCollection } from "@/lib/cms/validate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const defaults: Record<string, unknown> = {
  site: defaultSite,
  hero: defaultHero,
  stats: defaultStats,
  trustees: defaultTrustees,
  initiatives: defaultInitiatives,
  gallery: defaultGallery,
  news: defaultNews,
  newsletters: defaultNewsletters,
  mission: defaultMission,
  timeline: defaultTimeline,
  donations: defaultDonations,
};

export async function GET(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  const schema = schemaFor(collection);
  if (!schema) return fail("Unknown collection.", 404);

  const user = await editor();
  if (!user) return fail("Please sign in again.", 401);

  const doc = await readDoc(collection as CollectionName);
  return ok({
    collection,
    schema,
    draft: doc.draft,
    published: doc.published,
    updatedAt: doc.updatedAt,
    updatedBy: doc.updatedBy,
    publishedAt: doc.publishedAt,
    defaults: defaults[collection] ?? null,
  });
}

export async function PUT(request: Request, { params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  if (!schemaFor(collection)) return fail("Unknown collection.", 404);

  const user = await guard(request);
  if (isResponse(user)) return user;

  const body = (await request.json().catch(() => null)) as { data?: unknown } | null;
  if (!body || body.data === undefined) return fail("Nothing to save.", 422);

  let clean: unknown;
  try {
    clean = validateCollection(collection, body.data);
  } catch (error) {
    return fail(error instanceof Error ? error.message : "The content could not be saved.", 422);
  }

  await saveDraft(collection as never, clean, user.name);
  return ok({ saved: true, at: new Date().toISOString() });
}
