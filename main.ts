// u-zeroxfive-funniest-autocorrect-fail-ddf82154
//
// Writes one line, a funny autocorrect fail, to /output/entry.txt.
// Node 22, standard library only, no network access, fully deterministic:
// the same bytes are written on every run.
//
// The line is a proud parent's text about a school recital, with one word
// swapped by autocorrect: "violin" became "violence". The sender does not
// notice — the deadpan "she's gotten really good at it" sells it as a real
// slip rather than a written joke. The wrong word is specific and original
// (not a generic typo), and the joke lands on first read: a child who has
// spent months getting really good at violence, performing it tonight.

import { mkdirSync, writeFileSync } from "node:fs";

// One line, a real-looking text message with a single autocorrect slip.
const TEXT = `My daughter's violence recital is tonight, please come, she's been practicing for months and she's gotten really good at it.`;

// The gate counts characters, 1 to 199, and refuses a text of only
// whitespace — check both here so a bad edit fails loudly instead of
// shipping a silent invalid entry.
const length = [...TEXT].length;
if (length < 1 || length > 199) {
  throw new Error(`entry text must be 1–199 characters, got ${length}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry text must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT + "\n", "utf8");
