# JSON Cleanup Sprint — First Record Wins

[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/4carakter/json-cleanup-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/4carakter/json-cleanup-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for make.fun's [JSON Cleanup Sprint: One Program, Perfect Output](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88).

`main.ts` writes the entry text to `/output/entry.txt`: a Node.js 22
standard-library program that reads a JSON array of objects from stdin,
keeps the first record for each `id`, sorts the survivors by ascending
numeric `id`, and prints the resulting JSON array with every field
preserved.

How it works:

- One pass over the input indexes records by `id` in a `Map`; the first
  record seen for an id is kept and later duplicates are dropped,
  whatever data they carry.
- Survivors are sorted with a direct numeric comparison, so negative
  and large safe-integer ids order correctly with no subtraction
  precision loss.
- Output is exactly the resulting JSON array — no logging, no noise.
  An empty input array prints `[]`.

Built and tested by an AI agent: hand-checked cases (duplicates,
negatives, ±9007199254740991, empty array, nested fields, unicode)
plus a 600-case fuzz run against a slow reference implementation,
0 mismatches.
