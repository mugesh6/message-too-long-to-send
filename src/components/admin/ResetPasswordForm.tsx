"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminFetch } from "@/lib/cms/client";

export default function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }
    setBusy(true);
    const result = await adminFetch<{ ok: boolean }>("/api/admin/reset", {
      method: "POST",
      body: JSON.stringify({ token, password }),
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setDone(true);
    setTimeout(() => {
      router.replace("/admin/login");
      router.refresh();
    }, 1800);
  }

  if (!token) {
    return (
      <div>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-ink">This link is incomplete</h1>
        <p className="mt-2 text-sm text-body">The token is missing from the address. Ask for a new reset link.</p>
        <Link href="/admin/forgot" className="mt-5 inline-flex text-sm font-semibold text-royal underline underline-offset-4">
          Request a new link
        </Link>
      </div>
    );
  }

  if (done) {
    return (
      <div>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-ink">Password changed</h1>
        <p className="mt-2 text-sm text-body">
          Every other signed-in session has been ended. Taking you to the sign-in page…
        </p>
        <Link href="/admin/login" className="mt-5 inline-flex text-sm font-semibold text-royal underline underline-offset-4">
          Sign in now
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mt-2 font-serif text-2xl font-semibold text-ink">Choose a new password</h1>
      <p className="mt-2 text-sm text-muted">
        At least 10 characters, with a letter and a number. Signing in elsewhere will need the new password.
      </p>
      <form onSubmit={submit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-ink">
          New password
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-line bg-paper px-3 text-base text-ink outline-none focus:border-royal"
            autoComplete="new-password"
            required
          />
        </label>
        <label className="block text-sm font-medium text-ink">
          Repeat the password
          <input
            type="password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            className="mt-1 min-h-11 w-full rounded-lg border border-line bg-paper px-3 text-base text-ink outline-none focus:border-royal"
            autoComplete="new-password"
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
          {busy ? "Saving…" : "Save the new password"}
        </button>
      </form>
      <Link href="/admin/forgot" className="mt-5 inline-flex text-sm font-semibold text-royal underline underline-offset-4">
        The link did not work — ask for another
      </Link>
    </div>
  );
}
