import MediaLibrary from "@/components/admin/MediaLibrary";
import { currentUser } from "@/lib/cms/auth";
import { listMedia } from "@/lib/cms/media";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const user = await currentUser();
  if (!user) return null;
  const files = (await listMedia()).sort((a, b) => a.name.localeCompare(b.name));
  return <MediaLibrary initialFiles={files} canDelete={user.role === "admin"} />;
}
