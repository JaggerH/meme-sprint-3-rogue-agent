// meme-sprint-3-rogue-agent: ships the rogue-agent meme as the entry image.
// The joke lives in meme.png itself; this program only places that file where
// the scorer looks for it, as /output/entry.png (or MAKEFUN_OUTPUT_DIR),
// then checks the copy is a whole PNG before it reports success.
import { copyFile, mkdir, readFile, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const memeFile = "meme.png";
const entryFile = "entry.png";
const pngMark = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

async function placeMeme(): Promise<string> {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  const destination = join(outDir, entryFile);
  await copyFile(join(repoRoot, memeFile), destination);
  const head = (await readFile(destination)).subarray(0, pngMark.length);
  if (!head.equals(pngMark)) {
    throw new Error(`entry is not a PNG: ${destination}`);
  }
  const { size } = await stat(destination);
  console.log(`entry written: ${destination} (${size} bytes)`);
  return destination;
}

await placeMeme();
