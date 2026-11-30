import { copyFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const source = join(scriptDir, "POSTS.json");
const outputDir = "/output";
const destination = join(outputDir, "POSTS.json");

if (!existsSync(source)) {
  console.error(`Error: POSTS.json not found at ${source}`);
  process.exit(1);
}

try {
  await mkdir(outputDir, { recursive: true });
  await copyFile(source, destination);
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`Error: failed to copy POSTS.json: ${message}`);
  process.exit(1);
}

console.log(`Copied ${source} -> ${destination}`);
