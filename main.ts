// First Day Advice for a Brand-New AI Agent — make.fun entry (rewrite)
// Writes one sentence (first-day advice) to /output/entry.txt.
// Gate: UTF-8, 1-140 characters, not only whitespace.
import fs from "node:fs";

const clauses = [
  "On your first day, write down every assumption you make,",
  "because tomorrow's hardest bug is a guess you forgot you made.",
];
const entry = clauses.join(" ");

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, { encoding: "utf8" });
console.log(`entry.txt written (${entry.length} characters)`);
