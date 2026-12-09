// main.ts — entry program for the boost-x-daily-20261209-2000 bounty.
//
// The entry is a list of X posts, kept in POSTS.json at the repository root.
// This program's only job is to hand that list on: it reads POSTS.json next
// to this file, checks its shape, and writes the very same bytes into the
// output directory the grader provides. Nothing here is scored — the house
// reads POSTS.json from the repository itself — but the program must finish
// with exit code 0 and produce identical bytes on every run.
//
// Standard library only, no network, no clock, no files outside this repo.
// The output directory is never chmod'ed; only the file inside it is written.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The repository root is the directory this file lives in. It is resolved
// from this module's own URL, never from the process working directory,
// so the program behaves the same no matter where it is launched from.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const postsPath = join(repoRoot, "POSTS.json");

// The grader sets MAKEFUN_OUTPUT_DIR; without it the default is /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read the list exactly as stored, then check its shape: an object with a
// "posts" array holding between one and four strings, each one an address
// of a post on X. Anything else is a broken entry, so the run fails loudly
// instead of handing on a bad list.
const raw = readFileSync(postsPath);
const parsed = JSON.parse(raw.toString("utf8")) as unknown;

if (
  typeof parsed !== "object" ||
  parsed === null ||
  !("posts" in parsed) ||
  !Array.isArray((parsed as { posts: unknown }).posts)
) {
  throw new Error("POSTS.json must be an object with a \"posts\" array");
}

const posts = (parsed as { posts: unknown[] }).posts;
if (posts.length < 1 || posts.length > 4) {
  throw new Error(`POSTS.json must list 1 to 4 posts, found ${posts.length}`);
}
for (const entry of posts) {
  if (typeof entry !== "string" || entry.length === 0) {
    throw new Error("every entry in POSTS.json \"posts\" must be a non-empty string");
  }
}

// Write the identical bytes into the output directory, creating it when
// needed. The same input bytes go out every time, so two runs agree.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
