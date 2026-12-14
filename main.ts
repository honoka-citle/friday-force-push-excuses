// Entry for the make.fun bounty "Friday Force-Push Excuses".
// Writes the one-line excuse to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "It is Friday. The force-push was not a mistake, it was a team-building exercise for whoever is on call.";

const OUTPUT_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), TEXT + "\n", "utf8");
