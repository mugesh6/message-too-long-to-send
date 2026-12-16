import { promises as fs } from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { cookies } from "next/headers";
import { DATA_DIR, writeAtomic } from "./store";

export type Role = "admin" | "staff";
export type User = {
  id: string;
  username: string;
  name: string;
  email: string;
  role: Role;
  salt: string;
  hash: string;
  createdAt: string;
  lastLogin: string | null;
};

export type SessionUser = { id: string; username: string; name: string; role: Role };

const USERS_FILE = path.join(DATA_DIR, "users.json");
const SECRET_FILE = path.join(DATA_DIR, "secret.key");

export const SESSION_COOKIE = "anandam_session";
export const CSRF_COOKIE = "anandam_csrf";
export const SESSION_MAX_AGE = 60 * 60 * 8; // eight hours

type UsersFile = { users: User[] };

export async function readUsers(): Promise<User[]> {
  try {
    const raw = await fs.readFile(USERS_FILE, "utf8");
    const parsed = JSON.parse(raw) as UsersFile;
    return Array.isArray(parsed.users) ? parsed.users : [];
  } catch {
    return [];
  }
}

async function writeUsers(users: User[]) {
  await writeAtomic(USERS_FILE, JSON.stringify({ users } satisfies UsersFile, null, 2));
}

/**
 * Restores administrator and staff accounts from a CMS backup. Accounts already on
 * the server win (their password may be newer), only missing ones are added, and an
 * entry that does not look like a password account is skipped rather than trusted.
 */
export async function restoreUsers(raw: unknown, actor: string): Promise<number> {
  if (!Array.isArray(raw)) return 0;

  const users = await readUsers();
  const known = new Set(users.map((user) => user.username));
  let added = 0;

  for (const entry of raw as User[]) {
    if (!entry || typeof entry.username !== "string") continue;
    const username = entry.username.trim().toLowerCase();
    if (!/^[a-z0-9._-]{3,40}$/.test(username) || known.has(username)) continue;
    if (entry.role !== "admin" && entry.role !== "staff") continue;
    if (typeof entry.salt !== "string" || typeof entry.hash !== "string") continue;
    if (!/^[0-9a-f]{16,}$/.test(entry.salt) || !/^[0-9a-f]{64,}$/.test(entry.hash)) continue;

    users.push({
      id: typeof entry.id === "string" && entry.id ? entry.id : crypto.randomUUID(),
      username,
      name: typeof entry.name === "string" && entry.name.trim() ? entry.name.trim() : username,
      email: typeof entry.email === "string" ? entry.email.trim().toLowerCase() : "",
      role: entry.role,
      salt: entry.salt,
      hash: entry.hash,
      createdAt: typeof entry.createdAt === "string" ? entry.createdAt : new Date().toISOString(),
      lastLogin: typeof entry.lastLogin === "string" ? entry.lastLogin : null,
    });
    known.add(username);
    added += 1;
  }

  if (added) {
    await writeUsers(users);
    console.log(JSON.stringify({ level: "info", msg: "cms.backup_users_restored", added, actor }));
  }
  return added;
}

export function hashPassword(password: string, salt = crypto.randomBytes(16).toString("hex")) {
  const hash = crypto.scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString("hex");
  return { salt, hash };
}

export function verifyPassword(user: User, password: string) {
  const { hash } = hashPassword(password, user.salt);
  const a = Buffer.from(hash, "hex");
  const b = Buffer.from(user.hash, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export async function countUsers() {
  return (await readUsers()).length;
}

export async function createUser(input: {
  username: string;
  name: string;
  password: string;
  role: Role;
  email?: string;
}): Promise<User> {
  const users = await readUsers();
  const username = input.username.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,40}$/.test(username)) {
    throw new Error("Username must be 3–40 characters: letters, numbers, dot, dash or underscore.");
  }
  if (users.some((user) => user.username === username)) {
    throw new Error("That username is already in use.");
  }
  assertPasswordStrength(input.password);
  const email = normaliseEmail(input.email);
  const { salt, hash } = hashPassword(input.password);
  const user: User = {
    id: crypto.randomUUID(),
    username,
    name: input.name.trim() || username,
    email,
    role: input.role,
    salt,
    hash,
    createdAt: new Date().toISOString(),
    lastLogin: null,
  };
  users.push(user);
  await writeUsers(users);
  return user;
}

export function normaliseEmail(value: unknown) {
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!email) return "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    throw new Error("That email address does not look right.");
  }
  return email;
}

export async function updateUser(
  id: string,
  patch: { name?: string; role?: Role; password?: string; email?: string },
) {
  const users = await readUsers();
  const user = users.find((entry) => entry.id === id);
  if (!user) throw new Error("User not found.");
  if (patch.name !== undefined) user.name = patch.name.trim() || user.name;
  if (patch.role !== undefined) user.role = patch.role;
  if (patch.email !== undefined) user.email = normaliseEmail(patch.email);
  if (patch.password) {
    assertPasswordStrength(patch.password);
    const { salt, hash } = hashPassword(patch.password);
    user.salt = salt;
    user.hash = hash;
  }
  await writeUsers(users);
  return user;
}

export async function deleteUser(id: string) {
  const users = await readUsers();
  const remaining = users.filter((user) => user.id !== id);
  if (remaining.length === users.length) throw new Error("User not found.");
  if (!remaining.some((user) => user.role === "admin")) {
    throw new Error("At least one administrator must remain.");
  }
  await writeUsers(remaining);
}

export async function markLogin(id: string) {
  const users = await readUsers();
  const user = users.find((entry) => entry.id === id);
  if (!user) return;
  user.lastLogin = new Date().toISOString();
  await writeUsers(users);
}

export function assertPasswordStrength(password: string) {
  if (typeof password !== "string" || password.length < 10) {
    throw new Error("The password must be at least 10 characters long.");
  }
  if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
    throw new Error("The password must contain at least one letter and one number.");
  }
}

async function getSecret(): Promise<string> {
  try {
    const secret = (await fs.readFile(SECRET_FILE, "utf8")).trim();
    if (secret.length >= 32) return secret;
  } catch {
    // created below
  }
  const secret = crypto.randomBytes(48).toString("hex");
  await fs.mkdir(path.dirname(SECRET_FILE), { recursive: true, mode: 0o750 });
  try {
    await fs.writeFile(SECRET_FILE, secret, { flag: "wx", mode: 0o600 });
    return secret;
  } catch {
    // Another request created it first.
    return (await fs.readFile(SECRET_FILE, "utf8")).trim();
  }
}

/**
 * The server-only signing key, for other server modules that must sign their own
 * short-lived values (a donor's result link, for example). Never send it to a browser.
 */
export async function serverSigningKey(): Promise<string> {
  return getSecret();
}

function sign(value: string, secret: string) {
  return crypto.createHmac("sha256", secret).update(value).digest("base64url");
}

type Payload = { u: string; r: Role; e: number; v: string };

const sessionVersion = (user: User) => user.hash.slice(0, 12);

export async function createSessionToken(user: User): Promise<string> {
  const secret = await getSecret();
  const payload: Payload = {
    u: user.id,
    r: user.role,
    e: Date.now() + SESSION_MAX_AGE * 1000,
    v: sessionVersion(user),
  };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${sign(body, secret)}`;
}

export async function readSessionToken(token: string | undefined): Promise<Payload | null> {
  if (!token) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const secret = await getSecret();
  const expected = sign(body, secret);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Payload;
    if (!payload?.u || payload.e < Date.now()) return null;
    // A changed password invalidates every session signed with the old one.
    const user = (await readUsers()).find((entry) => entry.id === payload.u);
    if (!user || payload.v !== sessionVersion(user)) return null;
    return payload;
  } catch {
    return null;
  }
}

/** The signed-in user for the current request, or null. */
export async function currentUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  const payload = await readSessionToken(jar.get(SESSION_COOKIE)?.value);
  if (!payload) return null;
  const user = (await readUsers()).find((entry) => entry.id === payload.u);
  if (!user) return null;
  // A changed password invalidates every session that was signed with the old one.
  if (payload.v !== sessionVersion(user)) return null;
  return { id: user.id, username: user.username, name: user.name, role: user.role };
}

export async function requireAdmin(): Promise<SessionUser | null> {
  const user = await currentUser();
  return user?.role === "admin" ? user : null;
}

/**
 * Production cookies are always Secure, so a session can never travel over plain
 * HTTP. A site that genuinely runs without TLS (a bare IP preview) opts out by
 * setting NEXT_PUBLIC_SITE_URL to its http:// address.
 */
function cookiesNeedTls() {
  if (process.env.NODE_ENV !== "production") return false;
  return !(process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().startsWith("http://");
}

export function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: cookiesNeedTls(),
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export function csrfCookieOptions() {
  return {
    httpOnly: false,
    sameSite: "lax" as const,
    secure: cookiesNeedTls(),
    path: "/",
    maxAge: SESSION_MAX_AGE,
  };
}

export function newCsrfToken() {
  return crypto.randomBytes(24).toString("base64url");
}

/**
 * Mutating admin calls must carry the CSRF token from their cookie and come
 * from this origin. Both checks are cheap and stop cross-site form posts.
 */
export async function checkCsrf(request: Request): Promise<boolean> {
  const jar = await cookies();
  const expected = jar.get(CSRF_COOKIE)?.value;
  const provided = request.headers.get("x-csrf");
  if (!expected || !provided) return false;
  const left = crypto.createHash("sha256").update(expected).digest();
  const right = crypto.createHash("sha256").update(provided).digest();
  if (!crypto.timingSafeEqual(left, right)) return false;

  const origin = request.headers.get("origin");
  if (origin) {
    try {
      const originHost = new URL(origin).host;
      const host = request.headers.get("host");
      if (host && originHost !== host) return false;
    } catch {
      return false;
    }
  }
  return true;
}

// Simple in-memory throttle: five bad passwords, then a fifteen-minute pause.
type Attempt = { count: number; until: number };
const attempts = new Map<string, Attempt>();

export function throttleKey(request: Request, username: string) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return `${forwarded || "local"}:${username.toLowerCase()}`;
}

export function checkThrottle(key: string): { blocked: boolean; retryAfter: number } {
  const entry = attempts.get(key);
  if (!entry) return { blocked: false, retryAfter: 0 };
  if (entry.until > Date.now()) {
    return { blocked: true, retryAfter: Math.ceil((entry.until - Date.now()) / 1000) };
  }
  if (entry.until !== 0) attempts.delete(key);
  return { blocked: false, retryAfter: 0 };
}

export function recordFailure(key: string) {
  const entry = attempts.get(key) ?? { count: 0, until: 0 };
  entry.count += 1;
  if (entry.count >= 5) {
    entry.until = Date.now() + 15 * 60 * 1000;
    entry.count = 0;
  }
  attempts.set(key, entry);
}

export function clearFailures(key: string) {
  attempts.delete(key);
}
const RESETS_FILE = path.join(DATA_DIR, "password-resets.json");
const RESET_TTL_MS = 30 * 60 * 1000;

type ResetRecord = {
  tokenHash: string;
  userId: string;
  createdAt: string;
  expiresAt: string;
  usedAt: string | null;
};

async function readResets(): Promise<ResetRecord[]> {
  try {
    const raw = await fs.readFile(RESETS_FILE, "utf8");
    const parsed = JSON.parse(raw) as { resets?: ResetRecord[] };
    return Array.isArray(parsed.resets) ? parsed.resets : [];
  } catch {
    return [];
  }
}

async function writeResets(resets: ResetRecord[]) {
  await writeAtomic(RESETS_FILE, JSON.stringify({ resets }, null, 2));
}

const tokenHashOf = (token: string) => crypto.createHash("sha256").update(token).digest("hex");

/** Issues a reset token for the account with this username or email, or null. */
export async function createPasswordReset(
  identifier: string,
  now = Date.now(),
): Promise<{ token: string; user: User } | null> {
  const wanted = identifier.trim().toLowerCase();
  if (!wanted) return null;
  const user = (await readUsers()).find(
    (entry) => entry.username === wanted || (entry.email && entry.email === wanted),
  );
  if (!user || !user.email) return null;

  const token = crypto.randomBytes(32).toString("base64url");
  const live = (await readResets()).filter(
    (entry) => new Date(entry.expiresAt).getTime() > now && !entry.usedAt && entry.userId !== user.id,
  );
  live.push({
    tokenHash: tokenHashOf(token),
    userId: user.id,
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + RESET_TTL_MS).toISOString(),
    usedAt: null,
  });
  await writeResets(live.slice(-40));
  return { token, user };
}

export async function consumePasswordReset(
  token: string,
  password: string,
  now = Date.now(),
): Promise<User | null> {
  const hash = tokenHashOf(token.trim());
  const resets = await readResets();
  const entry = resets.find((item) => item.tokenHash === hash);
  if (!entry || entry.usedAt || new Date(entry.expiresAt).getTime() <= now) return null;

  const user = await updateUser(entry.userId, { password });
  for (const item of resets) {
    if (item.userId === entry.userId) item.usedAt = new Date(now).toISOString();
  }
  await writeResets(resets);
  return user;
}

export function resetLink(base: string, token: string) {
  return `${base.replace(/\/$/, "")}/admin/reset?token=${encodeURIComponent(token)}`;
}
