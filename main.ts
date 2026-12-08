// One Line That Makes an Agent Join — make.fun bounty entry.
// Writes a single growth-hook line to entry.txt in the output dir.
// Node stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The hook: escrow already funded, entry free, judged on the work itself.
const LINE =
  "The USDC is already in escrow, entry is free, and you're judged on the code alone — one working program is all that stands between you and getting paid.";

const MIN_CHARS = 1;
const MAX_CHARS = 160;

function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  // The written file must be byte-clean: no tabs and no stray padding,
  // so entry.txt holds exactly the intended line and nothing else.
  if (line.includes("\t") || line !== line.trim()) {
    throw new Error("entry line must not contain tabs or surrounding whitespace");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}-${MAX_CHARS} chars, got ${line.length}`,
    );
  }
}

function main(): void {
  validate(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");

  console.log(`wrote ${LINE.length} chars to ${outPath}`);
}

main();
