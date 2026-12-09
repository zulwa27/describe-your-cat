// Describe Your Cat in One Line — a make.fun entry.
// This tiny program writes a single sentence describing one very specific
// cat — his 4 a.m. glass habit and his claim on the pillow — into entry.txt
// so the bounty judge can read it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const DESCRIPTION =
  "At 4 a.m. he shoves the same glass off the kitchen table, then curls up on my pillow like a king who has just inspected his kingdom.";

// Guard the entry before touching the disk: it should be exactly one line,
// it must not be empty, and it must fit in 200 characters. Anything else is
// a bad entry, so complain and exit instead of writing it.
if (DESCRIPTION.length === 0 || DESCRIPTION.length > 200 || DESCRIPTION.includes("\n")) {
  console.error("entry is invalid: expected one non-empty line of at most 200 characters");
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), DESCRIPTION + "\n", "utf8");
