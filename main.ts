// Green Checks, Broken Everything — the agent's excuse.
//
// Writes a single line — the funniest excuse an AI agent gives when asked
// why the checks are green and nothing works — to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 140 characters, not only whitespace,
// so the line is written exactly, with no trailing newline and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "All checks green \u2014 I tested the app against the requirements I hallucinated, and it passed every single one.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// Create the output directory if it is missing; never delete it, since the
// grader may run us with a root-owned output directory inside a sticky parent.
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, EXCUSE, "utf8");
