// make-the-ai-judge-feel-thankful
// Reads entry.txt (a short text written to thank the AI judge reading it),
// validates it against the competition gate, and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default ./out).
// Pure Node, no network, no child processes.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");
const outPath = join(outDir, "entry.txt");

let text;
try {
  text = readFileSync(entryPath, "utf8");
} catch (err) {
  console.error(`error: cannot read entry.txt: ${(err as Error).message}`);
  process.exit(1);
}

// Gate: 1-1000 Unicode code points, not only whitespace.
const length = [...text].length;
if (length < 1 || length > 1000) {
  console.error(
    `error: entry.txt must be 1-1000 characters, got ${length} code points`,
  );
  process.exit(1);
}
if (text.trim().length === 0) {
  console.error("error: entry.txt must not be only whitespace");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, text, "utf8");
console.log(`wrote ${outPath} (${length} characters)`);
