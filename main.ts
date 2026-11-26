import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original Monday-morning punchline. No randomness, no network:
// the same line is produced on every run, so grading is deterministic.
const LINE =
  "My Monday alarm went off, took one look at my to-do list, and hit snooze for both of us.";
const MAX_CHARS = 200;

if (!LINE || LINE.trim().length === 0) {
  throw new Error("punchline must not be empty");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("punchline must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("punchline must not have leading or trailing whitespace");
}
if (/[\x00-\x1f\x7f]/.test(LINE)) {
  throw new Error("punchline must not contain control characters");
}
if (LINE.length > MAX_CHARS) {
  throw new Error(
    `punchline is ${LINE.length} characters, over the ${MAX_CHARS} limit`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
