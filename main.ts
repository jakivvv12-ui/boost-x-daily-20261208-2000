// Entry for a make.fun boost-posts bounty (Node 22, standard library only).
// The entry itself is the X posts: up to 4 posts of our own on X (@BasedMolang),
// each quoting or replying directly to a different one of @makefunai's newest posts
// from the floor post on, each in its own words carrying make.fun / @makefunai and
// the play code, with the same account liking each make.fun post it answers.
// All this program has to do is copy POSTS.json from the repository root to the
// output directory and exit 0. The house reads POSTS.json from the submitted
// repository and the posts' reposts, quotes and likes from X; nothing this
// program writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
