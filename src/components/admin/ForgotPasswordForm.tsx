"use client";

import Link from "next/link";
import { useState } from "react";
import { adminFetch } from "@/lib/cms/client";

export default function ForgotPasswordForm() {
  const [identifier, setIdentifier] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<{ mailConfigured: boolean } | null>(null);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const result = await adminFetch<{ ok: boolean; mailConfigured: boolean }>("/api/admin/forgot", {
      method: "POST",
      body: JSON.stringify({ identifier }),
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setDone({ mailConfigured: result.data.mailConfigured });
  }

  if (done) {
    return (
      <div>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-ink">Check your inbox</h1>
        <p className="mt-3 text-sm leading-relaxed text-body">
          If <strong className="font-semibold text-ink">{identifier}</strong> belongs to an account with an email
          address, a reset link is on its way. The link works once and lapses after 30 minutes.
        </p>
        {!done.mailConfigured && (
          <p className="mt-3 rounded-lg bg-peach px-3 py-2.5 text-sm leading-relaxed text-orange-deep">
            No mail service is configured on this server, so no email can be sent. Open{" "}
            <code className="font-semibold">.data/password-resets.log</code> on the server (hPanel → Files) and copy the
            newest link, or ask another administrator to change the password in Staff accounts.
          </p>
        )}
        <Link href="/admin/login" className="mt-5 inline-flex text-sm font-semibold text-royal underline underline-offset-4">
          Back to sign in
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mt-2 font-serif text-2xl font-semibold text-ink">Forgot your password?</h1>
      <p className="mt-2 text-sm text-muted">
        Enter the username or the email saved on the account. We will send a link to choose a new password.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-ink">
          Username or email
          <input
            value={identifier}
            onChange={(event) => setIdentifier(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-line bg-paper px-3 text-base text-ink outline-none focus:border-royal"
            autoComplete="username"
            required
          />
        </label>
        {error && (
          <p role="alert" className="rounded-lg bg-peach px-3 py-2 text-sm text-orange-deep">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy}
          className="min-h-11 w-full rounded-full bg-royal px-5 text-sm font-semibold text-white transition hover:bg-ink disabled:opacity-60"
        >
          {busy ? "Sending…" : "Send the reset link"}
        </button>
      </form>
      <Link href="/admin/login" className="mt-5 inline-flex text-sm font-semibold text-royal underline underline-offset-4">
        Back to sign in
      </Link>
    </div>
  );
}
