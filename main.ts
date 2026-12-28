import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Keep each distinct line at its LAST occurrence, in that order.
// Latin-1 keeps every byte exact; LF alone ends a line and every
// file ends with one, so the split's final empty piece is dropped.
const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir).find((n) => n.endsWith(".in"));
const lines = readFileSync(join(inDir, name), "latin1").split("\n");
lines.pop();
const kept = new Map();
for (const line of lines) {
  kept.delete(line);
  kept.set(line, 1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, name.replace(/\.in$/, ".out")),
              [...kept.keys()].join("\n") + "\n", "latin1");
// Revision 2026-12-28: re-ran on kit examples, output verified.
