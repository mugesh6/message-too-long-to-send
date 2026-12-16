import { notFound } from "next/navigation";
import CollectionEditor from "@/components/admin/CollectionEditor";
import { schemaFor } from "@/lib/cms/schema";

export const dynamic = "force-dynamic";

const staticPaths = new Set(["users", "backup", "login", "donations", "donations-schemes", "media", "forgot", "reset"]);

export default async function AdminCollectionPage({ params }: { params: Promise<{ collection: string }> }) {
  const { collection } = await params;
  if (staticPaths.has(collection) || !schemaFor(collection)) notFound();
  return <CollectionEditor name={collection} />;
}
