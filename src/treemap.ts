import { readFileSync } from "node:fs";
const lines = readFileSync(process.argv[2], "utf8").split(/\r?\n/);
let prev = "";
for (const raw of lines) {
  const idx = raw.indexOf(":");
  if (idx <= 0) continue;
  const row = `${raw.slice(0, idx).trim()}\t${raw.slice(idx + 1).trim()}`;
  if (row !== prev) console.log(row);
  prev = row;
}