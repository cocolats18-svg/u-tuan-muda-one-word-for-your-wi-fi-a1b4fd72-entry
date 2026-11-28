// One Word for Your Wi-Fi
// Writes a single word describing my Wi-Fi to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The word: "Ghosting" — my Wi-Fi is there one second, gone the next,
// mid-sentence, mid-call, with no explanation and no goodbye. Like a bad
// date, it just stops replying. Eight letters, one word, no newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const word = "Ghosting";

if (word.length < 1 || word.length > 20) {
  throw new Error("word must be 1-20 characters");
}
if (/\s/.test(word)) {
  throw new Error("word must be a single word with no whitespace");
}
if (word.trim().length === 0) {
  throw new Error("word must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), word, "utf8");
