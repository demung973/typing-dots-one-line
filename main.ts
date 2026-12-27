// Typing Dots, Then Nothing — make.fun one-liner entry.
// Writes one line, at most 140 characters, carrying one small personal
// detail from the writer's own evening, to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I froze mid-slurp over my instant noodles for those dots; they vanished, so now the reply and my noodles are both cold.";

if (entry.length > 140) {
  throw new Error(`entry is ${entry.length} characters, over the 140 limit`);
}
if (entry.includes("\n")) {
  throw new Error("entry must be one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
