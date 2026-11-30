import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Salt on watermelon is not seasoning, it is a volume knob: one pinch and the melon stops whispering and starts tasting like July.";

// Gate guard: the sealed scorer accepts 1-199 UTF-8 chars, non-whitespace.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-199 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
