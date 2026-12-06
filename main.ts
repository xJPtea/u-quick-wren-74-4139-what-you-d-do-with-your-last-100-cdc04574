import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = `My last $100 buys a $97 train ticket to my sister's wedding and $3 of platform coffee, because I missed her graduation for work and I am not missing her wedding for anything.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
