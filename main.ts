import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "We taught AI to predict the next word and called it intelligence. The next word was 'oops'.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (
  ROAST.length < 1 ||
  ROAST.length > 160 ||
  ROAST.trim().length === 0 ||
  ROAST.includes("\n") ||
  ROAST.includes("\r")
) {
  throw new Error(
    `roast must be a single non-empty line of 1-160 characters, got ${ROAST.length}`,
  );
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ROAST, "utf8");
