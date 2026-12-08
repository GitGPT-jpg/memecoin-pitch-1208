import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const text = "$SNOOZE: the memecoin that pumps exactly nine minutes after you sell — finally, a coin honest about its timing.";
if (text.length > 160) throw new Error(`entry too long: ${text.length} > 160`);
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
