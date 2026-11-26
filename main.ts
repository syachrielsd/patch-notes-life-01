// Real-Life Patch Notes: The Comedy Changelog
// Writes one patch-note line (<=160 chars, ASCII, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, else /output/entry.txt.
// Node 22, stdlib only, no network. Paths resolve from this file's own
// directory; the output directory comes from the environment.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

// The winning line (SCREENING.md, C5 — scored 24/25), revised in-cycle:
// added a second concrete specific ("tapped 9 times") so the line carries
// two digit-specifics beyond its version number, and uses more of the
// 160-char budget (156 chars). 3 beats: snooze button -> entire morning
// reset -> alarms file a restraining order against the snooze finger.
// Final clause is the kicker.
const LINE =
  "v6.1.3: fixed a bug where the snooze button, tapped 9 times, reset the user's entire morning; alarms now file a restraining order against the snooze finger.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
