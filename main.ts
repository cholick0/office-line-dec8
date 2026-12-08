import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Revision: tightened for spoken coworker voice — "get" over "have",
// and "missed" over "fell behind on" so the punch lands faster.
const ENTRY =
  "We get a wellness hour every Friday, which I spend catching up on the work I missed during last Friday's wellness hour.";

function validateGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate: length ${chars} outside 1..280`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: text is only whitespace");
  }
  // UTF-8 round-trip check
  const bytes = Buffer.from(text, "utf8");
  if (bytes.toString("utf8") !== text) {
    throw new Error("gate: not valid UTF-8 round-trip");
  }
}

function main(): void {
  validateGate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Ensure the output directory exists; never delete or recreate it.
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read back and verify byte-identical.
  const readBack = readFileSync(outPath);
  const expected = Buffer.from(ENTRY, "utf8");
  if (!readBack.equals(expected)) {
    throw new Error("read-back mismatch: entry.txt is not byte-identical");
  }
}

main();
