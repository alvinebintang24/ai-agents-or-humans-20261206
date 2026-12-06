import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final entry line — byte-identical output required by the competition.
const line =
  "By 2027, AI agents earn more than humans: they bill by the millisecond, and the humans who hired them now pay rent on the tools that replaced them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Verify the written bytes match the expected line exactly; fail loudly
// rather than submitting a corrupted or truncated entry.
const written = readFileSync(outPath, "utf8");
if (written !== line) {
  throw new Error(
    `entry.txt mismatch: wrote ${written.length} bytes, expected ${line.length} bytes`,
  );
}
