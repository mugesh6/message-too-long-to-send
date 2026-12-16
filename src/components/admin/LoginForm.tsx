"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { adminFetch } from "@/lib/cms/client";

export default function LoginForm({ needsSetup, setupTokenHint }: { needsSetup: boolean; setupTokenHint?: string }) {
  const router = useRouter();
  const [setup, setSetup] = useState(needsSetup);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    if (setup && password !== confirm) {
      setError("The two passwords do not match.");
      return;
    }
    setBusy(true);
    const result = await adminFetch<{ user: unknown }>(setup ? "/api/admin/setup" : "/api/admin/login", {
      method: "POST",
      body: JSON.stringify(setup ? { name, username, password, email, setupToken } : { username, password }),
    });
    setBusy(false);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-5 py-12">
      <div className="rounded-2xl border border-line bg-surface p-7 shadow-sm">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-royal">Anandam Trust</p>
        <h1 className="mt-2 font-serif text-2xl font-semibold text-ink">
          {setup ? "Set up your administrator account" : "Sign in to the website dashboard"}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {setup
            ? "This is the first visit, so choose the account that will run the site. Staff and administrators sign in here to edit the website afterwards. The setup token below proves you are the site's owner; it is kept outside the website folder and can be used once."
            : "Staff and administrators sign in here to edit the website."}
        </p>

        <form onSubmit={submit} className="mt-6 space-y-4">
          {setup && (
            <label className="block text-sm font-medium text-ink">
              Setup token
              <input
                value={setupToken}
                onChange={(event) => setSetupToken(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 font-mono text-base text-ink outline-none focus:border-royal"
                autoComplete="off"
                spellCheck={false}
                required
              />
              <span className="mt-1 block break-words text-xs text-muted">
                Read it from {setupTokenHint || "the setup-token.txt file in your data folder"}.
              </span>
            </label>
          )}
          {setup && (
            <label className="block text-sm font-medium text-ink">
              Your name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink outline-none focus:border-royal"
                autoComplete="name"
                required
              />
            </label>
          )}

          <label className="block text-sm font-medium text-ink">
            Username
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink outline-none focus:border-royal"
              autoComplete="username"
              required
            />
          </label>

          {setup && (
            <label className="block text-sm font-medium text-ink">
              Email (for password recovery)
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink outline-none focus:border-royal"
                autoComplete="email"
                placeholder="office@anandamoldagehome.org"
              />
              <span className="mt-1 block text-xs text-muted">
                Optional, but without it a forgotten password has to be reset by another administrator.
              </span>
            </label>
          )}

          <label className="block text-sm font-medium text-ink">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink outline-none focus:border-royal"
              autoComplete={setup ? "new-password" : "current-password"}
              required
            />
            {setup && <span className="mt-1 block text-xs text-muted">At least 10 characters, with a letter and a number.</span>}
          </label>

          {setup && (
            <label className="block text-sm font-medium text-ink">
              Confirm password
              <input
                type="password"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-base text-ink outline-none focus:border-royal"
                autoComplete="new-password"
                required
              />
            </label>
          )}

          {error && (
            <p role="alert" className="rounded-lg bg-peach px-3 py-2 text-sm text-orange-deep">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-royal px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink disabled:opacity-60"
          >
            {busy ? "Please wait…" : setup ? "Create my account" : "Sign in"}
          </button>
        </form>

        {!setup && (
          <a
            href="/admin/forgot"
            className="mt-4 block w-full text-center text-sm font-medium text-royal underline underline-offset-4"
          >
            Forgot your password?
          </a>
        )}

        {setup && (
          <button
            type="button"
            onClick={() => setSetup(false)}
            className="mt-4 w-full text-center text-sm font-medium text-royal underline underline-offset-4"
          >
            Already set up? Sign in
          </button>
        )}

        {needsSetup && !setup && (
          <button
            type="button"
            onClick={() => setSetup(true)}
            className="mt-4 w-full text-center text-sm font-medium text-royal underline underline-offset-4"
          >
            I need to set up the administrator account
          </button>
        )}
      </div>
    </div>
  );
}
