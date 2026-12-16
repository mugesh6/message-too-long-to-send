import Link from "next/link";
import ResetPasswordForm from "@/components/admin/ResetPasswordForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Choose a new password · Anandam CMS", robots: { index: false, follow: false } };

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;
  return (
    <div className="min-h-screen bg-paper">
      <div className="shell flex min-h-screen max-w-md flex-col justify-center py-16">
        <Link href="/" className="font-serif text-xl font-semibold text-ink">
          Anandam
        </Link>
        <p className="mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-muted">Dashboard</p>
        <ResetPasswordForm token={token ?? ""} />
      </div>
    </div>
  );
}
