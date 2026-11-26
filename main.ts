// The Internet in One Word — entry program.
// Writes a single word describing the whole internet to
// $MAKEFUN_OUTPUT_DIR/entry.txt (gate: 1-30 UTF-8 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One word for the whole internet.
const WORD = "Goblin";

// The gate refuses anything outside 1-30 characters or only whitespace,
// so fail loudly here instead of shipping a word the judge never sees.
if (WORD.length < 1 || WORD.length > 30 || WORD.trim().length === 0) {
  throw new Error(`word fails the 1-30 character gate: ${JSON.stringify(WORD)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
