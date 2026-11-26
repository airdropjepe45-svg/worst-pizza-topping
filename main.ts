import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Try our Password Pizza: topped with the one password you changed yesterday and already forgot — every slice asks you to verify it's really you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
