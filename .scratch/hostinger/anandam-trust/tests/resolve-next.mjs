import { pathToFileURL } from "node:url";

const SRC = new URL("../src/", import.meta.url);

// Node's ESM resolver does not resolve Next's bare subpath imports or the "@/" alias;
// map them to their real files so tests can import route handlers directly.
export async function resolve(specifier, context, next) {
  if (specifier === "next/server") return next("next/server.js", context);
  if (specifier.startsWith("@/")) {
    const rel = specifier.slice(2);
    const file = /\.[a-z]+$/.test(rel) ? rel : `${rel}.ts`;
    return next(pathToFileURL(new URL(file, SRC).pathname).href, context);
  }
  return next(specifier, context);
}
