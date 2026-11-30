// The Funniest Excuse for Skipping a Meeting — make.fun entry.
//
// The whole entry is one line. This program writes exactly that line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets
// it). The gate wants UTF-8 text of 1 to 140 characters, not only whitespace,
// so the program validates the line before writing and refuses to emit
// anything that would fail the gate.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry — I spent an hour on mute in the wrong meeting and nobody noticed, so I took it as a sign and skipped this one too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.txt");

const chars = [...EXCUSE].length;
if (chars < 1 || chars > 140 || EXCUSE.trim().length === 0) {
  console.error(`entry is ${chars} characters, must be 1-140 non-blank characters`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, EXCUSE, "utf8");

// Read it back: the graded run must see byte-identical output, so refuse
// to report success if the file on disk differs from the line by even a byte.
const written = readFileSync(target, "utf8");
if (written !== EXCUSE) {
  console.error("entry.txt on disk does not match the excuse line");
  process.exit(1);
}
console.log(`wrote ${target} (${chars} characters, ${Buffer.byteLength(EXCUSE, "utf8")} bytes)`);
