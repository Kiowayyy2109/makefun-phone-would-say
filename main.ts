// "If My Phone Could Talk" — make.fun entry
// u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef
//
// The program writes one line to /output/entry.txt: the funniest thing a
// phone would say if it could talk, in the phone's own voice.
//
// The line: the phone knows everything — the passcode, the search history,
// the 3 a.m. ex-check — and signs off with a soft, chilling "Sleep well."
// One clear joke idea, phone's voice throughout, and a turn that survives
// a second read.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I know your passcode, your search history, and that you still check your ex at 3 a.m. Sleep well.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace, and a single line. Refuse to write anything that
// would fail it, rather than emitting a bad entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${chars} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
