// The Moon Finally Answers Back — one line, 1 to 240 characters,
// in the voice of the Moon replying at last to the wishes, howls
// and late-night promises of everyone staring up at it.
// Writes the line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Four billion years of wishes, howls, and 2 a.m. promises — and not one of you has ever wished me good night back.";

// The bounty caps the line at 240 characters; refuse to emit an over-long one.
if (line.length < 1 || line.length > 240) {
  throw new Error(`line is ${line.length} characters, outside the 1-240 limit`);
}
if (!line.trim()) {
  throw new Error("line must not be only white space");
}
if (line.includes("\n")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
