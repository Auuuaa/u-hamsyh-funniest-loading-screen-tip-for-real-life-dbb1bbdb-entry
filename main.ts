// A loading screen tip for everyday life, delivered straight-faced.
// The single sentence below lands in entry.txt under the output
// directory named by MAKEFUN_OUTPUT_DIR, defaulting to /output.

import { join } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_FILE = "entry.txt";

const tipText = [
  "Tip: Your laundry chair is not storage;",
  "it is a save point for clothes you are absolutely wearing again tomorrow.",
].join(" ");

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, OUTPUT_FILE), `${tipText}\n`, "utf8");
