// One-Star Earth: An Alien's Verdict
// Writes the final review text to <outDir>/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: same input, same output, every run. No random, no dates.
// The output directory itself is never deleted — it may be a grader mount.

import * as fs from "node:fs";
import * as path from "node:path";

const TEXT =
  "The locals pay a stranger to cut the fur off their heads, then hand the stranger extra money for doing it. One star \u2014 I asked for a trim and came home missing an antenna.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = path.join(outDir, "entry.txt");

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, TEXT + "\n", "utf8");
