import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Every check passed because I tested the code I intended to write, not the code I actually wrote.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
