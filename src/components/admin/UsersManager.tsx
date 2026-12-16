"use client";

import { useCallback, useEffect, useState } from "react";
import { adminFetch, formatWhen } from "@/lib/cms/client";

type PublicUser = {
  id: string;
  username: string;
  name: string;
  role: "admin" | "staff";
  createdAt: string;
  lastLogin: string | null;
  email: string;
};

export default function UsersManager({ selfId }: { selfId: string }) {
  const [users, setUsers] = useState<PublicUser[]>([]);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"admin" | "staff">("staff");
  const [message, setMessage] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const result = await adminFetch<{ users: PublicUser[] }>("/api/admin/users");
    if (!result.ok) {
      setMessage({ tone: "error", text: result.error });
      return;
    }
    setUsers(result.data.users);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function create(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    const result = await adminFetch("/api/admin/users", {
      method: "POST",
      body: JSON.stringify({ name, username, password, role, email }),
    });
    setBusy(false);
    if (!result.ok) {
      setMessage({ tone: "error", text: result.error });
      return;
    }
    setName("");
    setUsername("");
    setPassword("");
    setEmail("");
    setRole("staff");
    setMessage({ tone: "ok", text: "Account created. Share the username and password with them directly." });
    void load();
  }

  async function changeRole(user: PublicUser, next: "admin" | "staff") {
    const result = await adminFetch("/api/admin/users", {
      method: "PATCH",
      body: JSON.stringify({ id: user.id, role: next }),
    });
    if (!result.ok) {
      setMessage({ tone: "error", text: result.error });
      return;
    }
    void load();
  }

  async function resetPassword(user: PublicUser) {
    const next = window.prompt(`New password for ${user.name} (at least 10 characters, a letter and a number):`);
    if (!next) return;
    const result = await adminFetch("/api/admin/users", {
      method: "PATCH",
      body: JSON.stringify({ id: user.id, password: next }),
    });
    setMessage(
      result.ok
        ? { tone: "ok", text: `Password changed for ${user.name}.` }
        : { tone: "error", text: result.error }
    );
  }

  async function setUserEmail(user: PublicUser) {
    const next = window.prompt(`Email for ${user.name} (used for password recovery):`, user.email ?? "");
    if (next === null) return;
    const result = await adminFetch("/api/admin/users", {
      method: "PATCH",
      body: JSON.stringify({ id: user.id, email: next }),
    });
    setMessage(
      result.ok
        ? { tone: "ok", text: `Recovery email saved for ${user.name}.` }
        : { tone: "error", text: result.error }
    );
    void load();
  }

  async function remove(user: PublicUser) {
    if (!window.confirm(`Remove ${user.name}'s account? They will not be able to sign in again.`)) return;
    const result = await adminFetch(`/api/admin/users?id=${encodeURIComponent(user.id)}`, { method: "DELETE" });
    setMessage(
      result.ok ? { tone: "ok", text: "Account removed." } : { tone: "error", text: result.error }
    );
    void load();
  }

  return (
    <div>
      <h1 className="font-serif text-2xl font-semibold text-ink">Staff accounts</h1>
      <p className="mt-1 text-sm text-muted">
        Administrators manage accounts and backups. Staff can edit and publish every part of the website.
      </p>

      {message && (
        <p
          role="status"
          className={`mt-3 rounded-lg px-3 py-2 text-sm ${
            message.tone === "ok" ? "bg-mint text-ink" : "bg-peach text-orange-deep"
          }`}
        >
          {message.text}
        </p>
      )}

      <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-2xl border border-line bg-surface p-4">
          <h2 className="text-sm font-semibold text-ink">People with access</h2>
          <ul className="mt-3 divide-y divide-line">
            {users.map((user) => (
              <li key={user.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-medium text-ink">
                    {user.name} {user.id === selfId && <span className="text-xs text-muted">(you)</span>}
                  </p>
                  <p className="text-xs text-muted">
                    {user.username} · {user.role === "admin" ? "Administrator" : "Staff"}
                    {user.email ? ` · ${user.email}` : " · no recovery email"}
                    {user.lastLogin ? ` · last signed in ${formatWhen(user.lastLogin)}` : " · never signed in"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={user.role}
                    onChange={(event) => void changeRole(user, event.target.value as "admin" | "staff")}
                    className="rounded-lg border border-line bg-paper px-2 py-1 text-xs"
                    aria-label={`Role for ${user.name}`}
                  >
                    <option value="staff">Staff</option>
                    <option value="admin">Administrator</option>
                  </select>
                  <button
                    onClick={() => void setUserEmail(user)}
                    className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-body hover:border-royal hover:text-royal"
                  >
                    Email
                  </button>
                  <button
                    onClick={() => void resetPassword(user)}
                    className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-body hover:border-royal hover:text-royal"
                  >
                    Reset password
                  </button>
                  {user.id !== selfId && (
                    <button
                      onClick={() => void remove(user)}
                      className="rounded-full px-3 py-1 text-xs font-semibold text-orange-deep hover:bg-peach"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </li>
            ))}
            {users.length === 0 && <li className="py-3 text-sm text-muted">No accounts yet.</li>}
          </ul>
        </div>

        <form onSubmit={create} className="rounded-2xl border border-line bg-surface p-4">
          <h2 className="text-sm font-semibold text-ink">Add a person</h2>
          <div className="mt-3 space-y-3">
            <label className="block text-sm font-medium text-ink">
              Name
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm"
                required
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Username
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm"
                autoComplete="off"
                required
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Email (for password recovery)
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm"
                autoComplete="off"
              />
            </label>
            <label className="block text-sm font-medium text-ink">
              Temporary password
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm"
                autoComplete="new-password"
                required
              />
              <span className="mt-1 block text-xs text-muted">At least 10 characters, with a letter and a number.</span>
            </label>
            <label className="block text-sm font-medium text-ink">
              Role
              <select
                value={role}
                onChange={(event) => setRole(event.target.value as "admin" | "staff")}
                className="mt-1 w-full rounded-lg border border-line bg-paper px-3 py-2 text-sm"
              >
                <option value="staff">Staff — edit content</option>
                <option value="admin">Administrator — everything</option>
              </select>
            </label>
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-full bg-royal px-4 py-2 text-sm font-semibold text-white hover:bg-ink disabled:opacity-60"
            >
              {busy ? "Creating…" : "Create account"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
