import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Directory this script lives in (the repo root).
const scriptDir = dirname(fileURLToPath(import.meta.url));

const source = join(scriptDir, "POSTS.json");
const outputDir = "/output";
const destination = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`POSTS.json not found next to main.ts (looked in ${scriptDir})`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

console.log(`Copied ${source} -> ${destination}`);
