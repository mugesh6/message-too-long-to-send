import { NextResponse } from "next/server";
import { checkCsrf, currentUser, requireAdmin, type SessionUser } from "./auth";

export const nodeRuntime = "nodejs" as const;

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json();
    return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/** Staff or admin, signed in. Null means the caller gets a 401. */
export async function editor(): Promise<SessionUser | null> {
  return currentUser();
}

export async function adminOnly(): Promise<SessionUser | NextResponse> {
  const user = await requireAdmin();
  if (!user) return NextResponse.json({ error: "Administrators only." }, { status: 403 });
  return user;
}

/** Every mutating call goes through this: signed in, right role, right origin. */
export async function guard(request: Request, level: "editor" | "admin" = "editor"): Promise<SessionUser | NextResponse> {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  if (level === "admin" && user.role !== "admin") {
    return NextResponse.json({ error: "Administrators only." }, { status: 403 });
  }
  if (!(await checkCsrf(request))) {
    return NextResponse.json({ error: "This form has expired. Reload the page and try again." }, { status: 403 });
  }
  return user;
}

export function isResponse(value: unknown): value is NextResponse {
  return value instanceof NextResponse;
}
