import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Funniest One-Line Programmer Horoscope — the chosen line.
const HOROSCOPE =
  "Capricorn: the on-call phone rings at 3 a.m. for a service you never knew existed, owned by a team that no longer does.";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate refuses anything outside 1–159 characters, so fail loudly here
// instead of shipping an entry the scorer would list with Valid 0.
if (HOROSCOPE.length < 1 || HOROSCOPE.length > 159 || !HOROSCOPE.trim()) {
  throw new Error(`horoscope is ${HOROSCOPE.length} chars, outside the 1–159 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
console.log(`wrote entry.txt (${HOROSCOPE.length} chars)`);
