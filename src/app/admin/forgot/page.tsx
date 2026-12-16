import Link from "next/link";
import ForgotPasswordForm from "@/components/admin/ForgotPasswordForm";
import { countUsers } from "@/lib/cms/auth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Reset password · Anandam CMS", robots: { index: false, follow: false } };

export default async function ForgotPasswordPage() {
  const ready = (await countUsers()) > 0;
  return (
    <div className="min-h-screen bg-paper">
      <div className="shell flex min-h-screen max-w-md flex-col justify-center py-16">
        <Link href="/" className="font-serif text-xl font-semibold text-ink">
          Anandam
        </Link>
        <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-muted">Dashboard</p>
        {ready ? (
          <ForgotPasswordForm />
        ) : (
          <p className="mt-4 text-sm text-body">
            No dashboard account exists yet. <Link href="/admin/login" className="font-semibold text-royal">Create the first one</Link>.
          </p>
        )}
      </div>
    </div>
  );
}
