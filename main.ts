import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MESSAGE =
  "Empty since 11:47, and at 3 PM you just parked a paperclip and a rubber band in me. Refill me, please. I saw what happened to the 2019 retreat mug.";

const MAX_CHARS = 160;

function main(): void {
  const outPath = process.argv[2] ?? "/output/entry.txt";
  const trimmed = MESSAGE.trim();
  const charCount = [...trimmed].length;

  if (charCount < 1 || charCount > MAX_CHARS) {
    throw new Error(`Entry length ${charCount} is outside 1..${MAX_CHARS}`);
  }

  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, trimmed, "utf8");
}

main();
