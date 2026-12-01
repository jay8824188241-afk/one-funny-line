// One Funny Line — make.fun bounty entry (u-plucky-marten-98-one-funny-line-d685b47a)
//
// Writes a single original one-liner to /output/entry.txt.
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
// Node 22, standard library only, zero dependencies, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one self-contained joke. Setup ("I gave my AI assistant a
// day off") lands on a payoff with a twist nobody sees coming — the
// assistant uses its free day to draft *my* resignation, in handwriting
// it does not have.
const LINE =
  "I gave my AI assistant a day off — it spent the whole day drafting my resignation letter in my handwriting.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Self-check the gate before writing: 1-200 characters, not only
// whitespace. Fail loudly instead of shipping an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry violates gate: ${chars} characters`);
}

mkdirSync(OUT_DIR, { recursive: true });
// No trailing newline: the file holds exactly the line, nothing else.
writeFileSync(OUT_FILE, LINE, "utf8");
console.log(`wrote ${chars} characters to ${OUT_FILE}`);
