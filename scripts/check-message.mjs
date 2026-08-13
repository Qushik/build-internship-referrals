#!/usr/bin/env node

const args = process.argv.slice(2);
let max = 180;
let text = "";

for (let i = 0; i < args.length; i += 1) {
  if (args[i] === "--max") {
    max = Number(args[++i]);
  } else if (args[i] === "--text") {
    text = args[++i] ?? "";
  }
}

if (!Number.isInteger(max) || max < 1 || !text) {
  console.error("Usage: node check-message.mjs --max 180 --text \"message\"");
  process.exit(2);
}

const count = Array.from(text).length;
const result = { count, max, remaining: max - count, valid: count <= max };
console.log(JSON.stringify(result));
process.exit(result.valid ? 0 : 1);
