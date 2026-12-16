import { promises as fs } from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { DATA_DIR, ensureDataDirs } from "./store";

// The first administrator can only be created by someone who holds this token.
// Set ANANDAM_SETUP_TOKEN in the hosting panel; when it is empty the CMS writes
// a random token into the data folder (never into the app folder) on first use.
export const SETUP_TOKEN_FILE = path.join(DATA_DIR, "setup-token.txt");

function digest(value: string) {
  return crypto.createHash("sha256").update(value).digest();
}

function fromEnv() {
  return process.env.ANANDAM_SETUP_TOKEN?.trim() ?? "";
}

export function setupTokenIsFromEnv() {
  return fromEnv().length > 0;
}

/** Where the person setting up the site finds the token (never an absolute disk path). */
export function setupTokenHint() {
  return setupTokenIsFromEnv()
    ? "the value of ANANDAM_SETUP_TOKEN in your hosting environment variables"
    : "the setup-token.txt file in your data folder (ANANDAM_DATA_DIR, or the anandam-data folder in your account's home directory)";
}

export async function setupToken(): Promise<string> {
  const env = fromEnv();
  if (env) return env;

  await ensureDataDirs();
  try {
    const existing = (await fs.readFile(SETUP_TOKEN_FILE, "utf8")).trim();
    if (existing.length >= 24) return existing;
  } catch {
    // No token yet.
  }

  const token = crypto.randomBytes(24).toString("base64url");
  try {
    await fs.writeFile(SETUP_TOKEN_FILE, `${token}\n`, { flag: "wx", mode: 0o600 });
    console.log(JSON.stringify({ level: "info", msg: "cms.setup_token_created", file: SETUP_TOKEN_FILE }));
    return token;
  } catch {
    // Another request created it first.
    return (await fs.readFile(SETUP_TOKEN_FILE, "utf8")).trim();
  }
}

export async function setupTokenMatches(candidate: string): Promise<boolean> {
  if (!candidate) return false;
  const token = await setupToken();
  if (!token) return false;
  return crypto.timingSafeEqual(digest(token), digest(candidate));
}

/** Called once the administrator exists: the token must not be usable again. */
export async function retireSetupToken() {
  if (setupTokenIsFromEnv()) return;
  try {
    await fs.unlink(SETUP_TOKEN_FILE);
  } catch {
    // Already gone.
  }
}
