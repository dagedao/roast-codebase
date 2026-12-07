// One Line, No Mercy: Roast Your Codebase — make.fun entry (program/v1).
// Copies entry.txt to /output/entry.txt and exits immediately.
// The gate only accepts 1-180 characters, so refuse to write a bad line.
// A roast is one line: reject embedded newlines, not just excess length.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const line = readFileSync(join(here, "entry.txt"), "utf8").trimEnd();
if (line.length < 1 || line.length > 180 || line.trim().length === 0) {
  throw new Error(`Line must be 1-180 non-blank characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("Line must be a single line");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.txt"), join(outDir, "entry.txt"));
console.log(`Wrote ${line.length} characters to ${join(outDir, "entry.txt")}:`);
console.log(line);
