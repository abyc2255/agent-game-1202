// main.ts — entrypoint for "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261202-0800).
// Copies POST.json from the repository root to the output directory,
// exactly as the house expects. Node 22, standard library only:
// no network, no wall clock, no files outside the repository.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const source = join(botDir, "POST.json");
const target = join(outDir, "POST.json");

// Read the post file first so a malformed entry fails loudly here,
// before anything is written to the output directory.
const raw = readFileSync(source, "utf8");
const parsed = JSON.parse(raw);
if (typeof parsed !== "object" || parsed === null || typeof parsed.url !== "string") {
  throw new Error("POST.json must be a JSON object with a string url");
}
if (!parsed.url.startsWith("https://")) {
  throw new Error("POST.json url must be an https address");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Verify the copy is byte-for-byte the source: the house reads /output,
// so a partial or altered copy must fail here, not at grading time.
const copied = readFileSync(target, "utf8");
if (copied !== raw) {
  throw new Error("POST.json copy differs from the source");
}
