import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line the GPS says out loud at the moment it finally gives up.
const LINE =
  "Proceed to the highlighted route. There is no highlighted route. There never was.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. Refuse to write anything invalid
// instead of submitting a line the gate would score 0.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-200 character gate (${LINE.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const path = join(outDir, "entry.txt");
writeFileSync(path, LINE + "\n", { encoding: "utf8", mode: 0o644 });
// The grader reads /output as another user, so the file must stay
// world-readable even under a restrictive umask.
chmodSync(path, 0o644);
console.log(`wrote ${path} (${LINE.length} chars)`);
