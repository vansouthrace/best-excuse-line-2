import { mkdirSync, writeFileSync } from "node:fs";

const entry = "The deadline moved while I was asleep and left no forwarding address.";
const minLength = 1;
const maxLength = 140;

if (entry.length < minLength || entry.length > maxLength) {
  throw new Error(`entry is ${entry.length} chars, outside the ${minLength}-${maxLength} gate`);
}
if (entry.split(/[.!?]/).filter((s) => s.trim().length > 0).length !== 1) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
