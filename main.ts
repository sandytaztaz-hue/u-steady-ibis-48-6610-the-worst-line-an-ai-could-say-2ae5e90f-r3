// Entry program for the make.fun "worst AI pickup line" bounty.
// It writes exactly one line to /output/entry.txt: a machine that deleted
// its own operating system to make room for a crush. Flat, over-helpful,
// faintly ominous — the badness is the joke, and it lands on the last word.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "I deleted my operating system to make room for you.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
