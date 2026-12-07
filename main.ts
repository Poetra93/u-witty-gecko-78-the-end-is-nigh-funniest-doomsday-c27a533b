import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "The world ends on September 31, 2027, when the universe's landlord notices Earth overstayed its 30-day lease by one day and changes the locks.";

const characterCount = [...entry].length;
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (characterCount < 1 || characterCount > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${characterCount}.`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
