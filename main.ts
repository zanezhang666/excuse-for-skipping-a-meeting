import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The entry is one line in excuse.txt. main.ts is the delivery mechanism:
// read it, check it is a single usable line, write it out verbatim.
const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "excuse.txt"), "utf8");

// excuse.txt holds the line plus a trailing newline; the entry is the line.
const line = raw.replace(/\r?\n$/, "");

if (line.trim().length === 0) {
  throw new Error("excuse.txt is blank");
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("excuse must be a single line");
}
const chars = [...line].length;
if (chars < 1 || chars > 140) {
  throw new Error(`excuse is ${chars} characters, outside the 1-140 range`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read it back and confirm the output is byte-identical to the entry.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error("read-back mismatch: entry.txt differs from excuse.txt");
}

console.log(`wrote ${outPath} (${chars} characters, verified byte-identical)`);
