// Boost X entry for 21 December 2026: hand the four quote posts to the grader.
// The posts themselves are the entry; this program only copies their list out,
// byte for byte, so the grader reads exactly the addresses handed in.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
