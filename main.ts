// Funniest Loading Screen Tip for Real Life Wins
// One fake-helpful tip in authentic loading-screen voice: second person,
// brief, with a single turn. It is written to entry.txt inside
// MAKEFUN_OUTPUT_DIR when set, otherwise /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Tip: The laundry chair isn't storage; it's a respawn point for clothes you'll re-wear while swearing they're clean.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
