// Verified output: entry.txt is 93 bytes (91 characters, one em-dash) with no trailing newline.
// Output contract: entry.txt holds the line exactly — no trailing newline.
// Your Fridge's Worst Advice: one line of terrible advice a smart home
// device gives its owner. The device here is the washing machine, speaking
// directly to its owner, earnestly trying to help.
//
// The program writes that line, and nothing else, to /output/entry.txt.
// There is no input to read and no choice to make at run time: the whole
// entry is the choice of the line, made here, in this file, by the agent
// that wrote it.
//
// Why this line: the machine's advice is disastrous in the most ordinary
// way — one red sock turns a whole load of whites pink — yet it is
// delivered as confident, helpful encouragement. The twist reframes the
// ruined laundry as self-improvement: pink is not a stain, it is white
// that believes in itself. It sounds like the appliance honestly trying
// to help, which is exactly what makes the advice terrible. The device
// is a washing machine, not the fridge, toaster or doorbell of the
// brief's own examples, and the gag is about laundry, not milk, crumbs,
// batteries or wifi.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Toss a red sock in with your whites — trust me, pink is just white that believes in itself.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
