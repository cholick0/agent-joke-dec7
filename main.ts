import { writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  'My agent ran 14 tools, spawned a subagent to double-check, and came back with a confident, fully cited "probably."';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
