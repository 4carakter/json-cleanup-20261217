// Writes the entry text (a Node.js 22 program solving the JSON
// cleanup task) to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// Keep the first record per id, sort by ascending numeric id,
// and print the survivors with every field preserved.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id;
// later duplicates are dropped, whatever data they carry.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric order, negatives and large safe integers included:
// compare directly so subtraction never loses precision.
const survivors = [...firstById.values()].sort(
  (a, b) => (a.id > b.id) - (a.id < b.id),
);

process.stdout.write(JSON.stringify(survivors));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
