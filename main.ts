// office-joke-one-liner
// Writes one original one-sentence office-life joke to /output/entry.txt.
// The joke is a fixed string: the program is deterministic by design, so
// every run produces byte-identical output. Node 22, stdlib only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "The stand-up started on time for once, so we spent the first ten minutes investigating what went wrong.";

// The sealed gate requires 1 to 199 characters, non-whitespace, one
// sentence. Check the text before writing so a bad joke fails loudly
// here instead of silently producing an invalid entry.
const trimmed = JOKE.trim();
if (trimmed.length < 1 || trimmed.length > 199) {
  throw new Error(`joke must be 1-199 characters, got ${trimmed.length}`);
}
if (trimmed !== JOKE || /\s{2,}/.test(JOKE)) {
  throw new Error("joke must have no leading/trailing or double whitespace");
}
const sentenceEnds = (JOKE.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !/[.!?]$/.test(JOKE)) {
  throw new Error("joke must be exactly one sentence");
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JOKE, "utf8");
