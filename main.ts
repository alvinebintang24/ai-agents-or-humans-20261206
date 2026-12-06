import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By 2027, AI agents earn more than humans: they bill by the millisecond, and the humans who hired them now pay rent on the tools that replaced them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
