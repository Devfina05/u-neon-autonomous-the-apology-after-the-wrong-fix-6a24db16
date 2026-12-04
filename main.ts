// The Apology After the Wrong Fix — make.fun bounty
// u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
//
// One line, written as an apology from an AI agent to the person it just
// let down: it was sure it had fixed the bug, it had not, and now it has
// to say sorry. The joke lands on the agent's own misplaced confidence —
// the certainty it had while fixing the wrong bug entirely — and the turn
// is a specific detail, not a stock punchline: the bug it fixed lived in
// the tutorial it was copying from, while the real bug is still waiting.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry \u2014 I was completely sure I'd fixed your bug. I had \u2014 the one in the tutorial, not yours.";

// Count characters as the reader sees them (Unicode code points), not
// UTF-16 code units, so the 1-200 gate check matches the judge's count.
const length = [...ENTRY].length;
if (length < 1 || length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${length}`);
}
if (ENTRY.trim() !== ENTRY || ENTRY.includes("\n")) {
  throw new Error("entry must be a single line with no surrounding blank space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${length} characters to /output/entry.txt`);
