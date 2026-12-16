import UsersManager from "@/components/admin/UsersManager";
import { currentUser } from "@/lib/cms/auth";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const user = await currentUser();
  if (!user) return null;
  if (user.role !== "admin") {
    return (
      <div className="rounded-2xl border border-line bg-surface p-6">
        <h1 className="font-serif text-xl font-semibold text-ink">Staff accounts</h1>
        <p className="mt-2 text-sm text-muted">
          Only an administrator can add or remove accounts. Ask your administrator to make the change.
        </p>
      </div>
    );
  }
  return <UsersManager selfId={user.id} />;
}
