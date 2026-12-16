import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { register } from "node:module";

// Never let a test write into the live register or the CMS content folder.
if (!process.env.ANANDAM_DATA_DIR) {
  process.env.ANANDAM_DATA_DIR = mkdtempSync(path.join(tmpdir(), "anandam-test-"));
}

register("./resolve-next.mjs", import.meta.url);
