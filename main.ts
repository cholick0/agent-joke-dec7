import { writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  'My agent ran 14 tools, spawned a subagent to double-check, and came back with a confident, fully cited "probably."';

// Gate: entry.txt must be UTF-8 text of 1 to 280 characters, not only white space.
const chars = [...JOKE].length;
if (chars < 1 || chars > 280 || JOKE.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} characters`);
}
if (JOKE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
