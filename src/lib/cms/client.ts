"use client";

export function readCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.split("; ").find((entry) => entry.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

type Result<T> = { ok: true; data: T } | { ok: false; error: string; status: number };

/** Every admin call carries the CSRF token and the session cookie. */
export async function adminFetch<T = unknown>(url: string, init: RequestInit = {}): Promise<Result<T>> {
  const headers = new Headers(init.headers);
  headers.set("x-csrf", readCookie("anandam_csrf"));
  if (init.body !== undefined && !(init.body instanceof FormData)) {
    headers.set("content-type", "application/json");
  }

  try {
    const response = await fetch(url, { ...init, headers, credentials: "same-origin", cache: "no-store" });
    const text = await response.text();
    const payload = text ? (JSON.parse(text) as T & { error?: string }) : ({} as T);
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: (payload as { error?: string }).error ?? "Something went wrong. Please try again.",
      };
    }
    return { ok: true, data: payload };
  } catch {
    return { ok: false, status: 0, error: "The server could not be reached. Check your connection." };
  }
}

export function formatWhen(iso: string | null | undefined): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return "";
  }
}
