// meme-sprint-3-rogue-agent: ships the rogue-agent meme as the entry image.
// The joke lives in meme.png itself; this program only places that file where
// the scorer looks for it, as /output/entry.png (or MAKEFUN_OUTPUT_DIR).
import { copyFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const memeFile = "meme.png";
const entryFile = "entry.png";

async function placeMeme(): Promise<string> {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  const destination = join(outDir, entryFile);
  await copyFile(join(repoRoot, memeFile), destination);
  return destination;
}

const written = await placeMeme();
console.log(`entry written: ${written}`);
