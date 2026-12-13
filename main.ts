// Boost X entry: copies POSTS.json from the repository root to the output
// directory and exits 0. The entry itself is the four X posts POSTS.json
// names; the house reads their counts from X. Nothing written here is scored.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json copy failed: ${(err as Error).message}`);
  process.exit(1);
}
