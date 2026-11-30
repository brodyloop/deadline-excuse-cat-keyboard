import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one line, at most 120 characters, the funniest excuse
// a human gives for missing a deadline.
function excuse(): string {
  const who = "My cat";
  const what = "sat on the keyboard and sent the draft to the wrong client";
  const when = "before I could stop her.";
  return `${who} ${what} ${when}`;
}

const LINE = excuse();
if (LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
