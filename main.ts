import { mkdirSync, writeFileSync } from "node:fs";

// Your houseplant's one-line performance review of you, its caretaker.
// The joke's mechanism: the plant grades the human's watering the way a
// manager grades an employee — the care pattern (panic, all at once, after
// months of nothing) mirrors how the human treats their own friendships,
// and the verdict lands in flat HR language: "Needs improvement."
const LINE =
  "You water me the way you water your friendships: in a panic, all at once, after months of nothing. Needs improvement.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry must be 1-199 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
