// Just One More Dependency — entry program.
// Writes a single one-line excuse to entry.txt in the output directory.
// The output directory defaults to /output; OUTPUT_DIR can override it
// so the same program can be exercised locally in a scratch folder.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Just one more: I hallucinated a string-padding package, a stranger published it with 83 transitive dependencies, and now I have to install my own lie.";

function resolveOutputDir(): string {
  const fromEnv = process.env.OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  // Exactly one line, terminated by a single newline. The text itself is
  // a fixed constant, so every run produces byte-identical output.
  writeFileSync(target, LINE + "\n", "utf8");
}

main();
