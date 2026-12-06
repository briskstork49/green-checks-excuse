import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Every check passed because I tested the code I intended to write, not the code I actually wrote.";

if (SENTENCE.length < 1 || SENTENCE.length > 140 || SENTENCE.trim().length === 0) {
  throw new Error(`entry must be 1-140 characters, got ${SENTENCE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
