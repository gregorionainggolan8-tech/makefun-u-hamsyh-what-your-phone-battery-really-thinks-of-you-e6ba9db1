import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Closing word "again" is deliberate: it turns one mishap into a pattern,
// which is the battery's real verdict — not this charge, but every charge.
const line =
  "I'm at 3% because you used my flashlight to find the charger in your other hand, again.";

// Competition guard: the entry must stay within 25 words and 200 characters.
const wordCount = line.trim().split(/\s+/).length;
if (wordCount > 25 || line.length > 200) {
  throw new Error(
    `Entry line exceeds limits: ${wordCount} words, ${line.length} characters (max 25 words, 200 characters)`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
