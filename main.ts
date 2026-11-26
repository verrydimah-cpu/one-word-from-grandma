// One Word From Grandma entry for make.fun.
// Writes grandma's single word about AI to entry.txt inside the output
// directory. The output directory comes from the MAKEFUN_OUTPUT_DIR
// environment variable, falling back to /output, exactly where the
// grader looks.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: grandma heard the family talking about "ChatGPT" and, the way
// grandmas do, filed it under the thing she actually trusts — tea. She
// would text it exactly like this, capital letters and all, certain that
// the robot runs on a nice hot cup. One word, instantly readable,
// unmistakably about AI, warm and a little baffled: pure grandma.
const WORD = "ChatGPTea";

// The gate allows 1 to 30 characters and nothing but white space fails;
// keep the word honest before it ever reaches the file.
if (WORD.length < 1 || WORD.length > 30 || WORD.trim().length === 0) {
  throw new Error("entry word outside the gate limits");
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Clear only the contents of the output dir, never the dir itself.
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }

  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
