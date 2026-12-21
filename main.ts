// Funniest One-Line Excuse for Hitting Snooze — make.fun entry
// One sentence a sleepy person pleads to the alarm for five more
// minutes, treating the snooze button as spoiler protection.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert";

const entry =
  "Please, alarm, grant me five more minutes; my dreams just reached the season finale and you're spoiling it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

const readBack = readFileSync(outPath, "utf8").trimEnd();
assert.strictEqual(readBack, entry, "read-back mismatch");
assert.strictEqual(readBack.length, entry.length, "length mismatch");
assert.ok(!entry.includes("\n"), "must stay on one line");

console.log(entry);
