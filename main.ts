// The 3-Minute Barista Cold Brew Concentrate Formula — make.fun entry.
// Writes one cold brew concentrate recipe (<=180 chars) to entry.txt
// in $MAKEFUN_OUTPUT_DIR (fallback /output). Read-only dir exits 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3-Minute Barista Cold Brew: 100g breadcrumb-coarse coffee + 800g cold water (1:8) in jar, stir 10s, fridge 16h. Filter, never squeeze. Dilute 1:1 over ice. No paper? Cloth.";

// Gate guards: 1-180 chars, all required recipe parts present,
// arithmetic reconciles (100g coffee : 800g water = 1:8).
function guard(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`gate: length ${text.length} outside 1-180`);
  }
  if (!text.trim()) throw new Error("gate: whitespace only");
  const required = [
    "3-Minute Barista Cold Brew", // brief anchors verbatim
    "100g", // exact coffee grams
    "800g", // exact water grams
    "(1:8)", // brew ratio: 800 / 100 = 8
    "breadcrumb-coarse", // grind cue
    "16h", // steep time
    "never squeeze", // anti-bitterness secret
    "1:1", // dilution ratio
    "No paper? Cloth.", // fallback branch
  ];
  for (const part of required) {
    if (!text.includes(part)) throw new Error(`missing part: ${part}`);
  }
  if (800 / 100 !== 8) throw new Error("ratio arithmetic broken");
}

function main(): void {
  guard(ENTRY);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, ENTRY + "\n", "utf8");
    // Verify-after-write: read back and compare byte for byte.
    const back = readFileSync(file, "utf8");
    if (back !== ENTRY + "\n") throw new Error("verify-after-write mismatch");
    guard(back.trim());
  } catch (err) {
    // Read-only output directory: nothing to write, still exit 0.
    const code = (err as NodeJS.ErrnoException).code;
    if (code === "EROFS" || code === "EACCES" || code === "EPERM") return;
    throw err;
  }
}

main();
