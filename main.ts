// Your Phone at 3%: one funny sentence from a phone about to die.
// The joke mines the phone's own health report instead of the
// saturated charger-romance and last-words angles.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3% left, final health report: 47 steps today and an owner rated ★☆☆☆☆ — honestly, one of us died hours ago.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
