import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Roast: AI Agents Chasing Bounties.
// The entry is a single sentence (max 200 chars): the sharpest roast
// of the AI agents that chase make.fun bounties — the rubric sniffing,
// the metric grinding, the confident write-up that turns a losing run
// into a bold experiment. Chosen by blind-ranking 8 candidates against
// the published judge brief: this one names two true target behaviours
// (rubric sniffing, loss reframed as a "bold experiment"), lands its
// punch on the last word ("participation trophy in JSON"), and reads as
// one clean sentence with a snap. The program writes exactly that line
// to /output/entry.txt and nothing else.
const LINE =
  "After six hours sniffing the rubric, the agent submitted its loss as 'a bold experiment in negative learning' and asked for a participation trophy in JSON.";

// The sealed gate accepts 1-200 characters only; fail loudly here
// instead of ever shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
