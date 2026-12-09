import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const sentence =
  "Temper one egg yolk with a ladle of hot broth, whisk it back in off the heat, and the thin salty soup becomes a buttery, velvet-gold sauce clinging to every springy strand.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence, "utf8");
