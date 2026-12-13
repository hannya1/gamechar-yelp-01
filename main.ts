import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "★★☆☆☆ He skipped every cutscene, then paused me mid-boss to ask who the villain is. I've died 214 times for a man speedrunning his own confusion.";

if ([...line].length > 199) throw new Error("line exceeds 199 characters");
if (line.includes("\n")) throw new Error("entry must be a single line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`characters: ${[...line].length}`);
