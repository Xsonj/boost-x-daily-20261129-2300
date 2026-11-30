import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Directory containing this script (the repo root when run in place).
const scriptDir = dirname(fileURLToPath(import.meta.url));

const source = join(scriptDir, "POSTS.json");
const outputDir = "/output";
const destination = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`error: POSTS.json not found next to main.ts (looked in ${scriptDir})`);
  process.exit(1);
}

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(source, destination);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`error: failed to copy POSTS.json to ${destination}: ${reason}`);
  process.exit(1);
}

console.log(`Copied ${source} -> ${destination}`);
