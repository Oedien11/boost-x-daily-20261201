// Entry program for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from
// the repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the
// posts themselves: posts of your own on X, all from one account, each quoting or replying directly to a
// different one of make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in
// each one's own words; the house reads POSTS.json from the repository, and their reposts, quotes and likes
// from X. Nothing this program writes is scored. It first checks POSTS.json lists one to four posts, and
// refuses a malformed list instead of copying it.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The entry is only valid with one to four posts, all from one account: refuse
// a malformed list instead of copying it, so a bad POSTS.json fails loudly.
let postCount: number;
try {
  const parsed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8')) as {
    posts: unknown;
  };
  postCount = Array.isArray(parsed.posts) ? parsed.posts.length : 0;
} catch {
  console.error(`POSTS.json could not be read from ${BOT_DIR}.`);
  process.exit(1);
}
if (postCount < 1 || postCount > 4) {
  console.error('POSTS.json must list 1 to 4 posts.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
