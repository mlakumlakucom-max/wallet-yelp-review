import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ Emptied at 2 a.m. for a glow-in-the-dark toilet seat, billed $14/mo for a meditation app unopened since March, stuffed with lint and receipts — then he calls ME 'bad with money.'";

if (!line.trim() || [...line].length > 199 || line.includes("\n") || line.includes("\r") || line !== line.trim()) {
  throw new Error(`Invalid entry: ${[...line].length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`${[...line].length} characters`);
