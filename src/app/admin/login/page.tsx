import { redirect } from "next/navigation";
import LoginForm from "@/components/admin/LoginForm";
import { countUsers, currentUser } from "@/lib/cms/auth";
import { setupToken, setupTokenHint } from "@/lib/cms/setup";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in · Anandam CMS", robots: { index: false, follow: false } };

export default async function AdminLoginPage() {
  if (await currentUser()) redirect("/admin");
  const needsSetup = (await countUsers()) === 0;
  // Creates the private token file on the first visit so the operator can read it.
  if (needsSetup) await setupToken();
  return (
    <div className="min-h-screen bg-paper">
      <LoginForm needsSetup={needsSetup} setupTokenHint={needsSetup ? setupTokenHint() : ""} />
    </div>
  );
}
