import { pathToFileURL } from "node:url";

const SRC = new URL("../src/", import.meta.url);

// Node's ESM resolver does not resolve Next's bare subpath imports or the "@/" alias;
// map them to their real files so tests can import route handlers directly.
export async function resolve(specifier, context, next) {
  if (specifier.startsWith("next/") && !/\.[a-z]+$/.test(specifier)) return next(`${specifier}.js`, context);
  if (specifier.startsWith("@/")) {
    const rel = specifier.slice(2);
    const file = /\.[a-z]+$/.test(rel) ? rel : `${rel}.ts`;
    return next(pathToFileURL(new URL(file, SRC).pathname).href, context);
  }
  // Relative imports inside src/ are written without an extension, as Next allows.
  if (specifier.startsWith(".") && !/\.[a-z]+$/.test(specifier) && context.parentURL) {
    return next(new URL(`${specifier}.ts`, context.parentURL).href, context);
  }
  return next(specifier, context);
}
