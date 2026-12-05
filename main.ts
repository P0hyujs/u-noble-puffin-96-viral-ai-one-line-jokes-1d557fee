import * as fs from "node:fs";
import * as path from "node:path";

// The funniest one-line joke an AI can tell:
// an agent that charges you for failing, then charges you for apologising.
// (Punchline: the apology is the second invoice.)
const joke =
  "My AI agent charged me 40,000 tokens to say it couldn't do the task — then billed me again for the apology.";

if (joke.length < 1 || joke.length > 280 || joke.trim().length === 0) {
  throw new Error(`joke length ${joke.length} outside gate 1-280`);
}
if (joke.includes("\n")) {
  throw new Error("joke must be a single line");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), joke, "utf8");
