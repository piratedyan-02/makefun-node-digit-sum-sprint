// Node 22 Digit Sum Sprint: Fastest Parser Wins
// Entry for the make.fun bounty ($2,
// https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b),
// by @piratedyan-02.
//
// Reads the whole input from standard input (up to 64 MiB), finds every
// unsigned decimal integer (a maximal run of digits 0-9, each run below
// 2^53), and prints "<total sum> <count>".
// The total may pass 2^53, so it is kept exact: small numbers accumulate
// in a Number partial sum that is flushed into a BigInt before it could
// lose integer precision, and very large single numbers go straight to
// the BigInt total.
import { readFileSync } from "node:fs";

const data = readFileSync(0);
const length = data.length;

let total = 0n;
let partial = 0;
let count = 0;
let value = 0;
let inNumber = false;

for (let i = 0; i < length; i++) {
  const byte = data[i];
  if (byte >= 48 && byte <= 57) {
    value = value * 10 + (byte - 48);
    inNumber = true;
  } else if (inNumber) {
    count++;
    if (value > 1000000000000) {
      // Large single value: add exactly, bypassing the partial sum.
      total += BigInt(value);
    } else {
      partial += value;
      if (partial > 4503599627370496) {
        // 2^52: flush while the partial is still an exact integer.
        total += BigInt(partial);
        partial = 0;
      }
    }
    value = 0;
    inNumber = false;
  }
}

if (inNumber) {
  count++;
  if (value > 1000000000000) {
    total += BigInt(value);
  } else {
    partial += value;
  }
}

total += BigInt(partial);
process.stdout.write(total.toString() + " " + count + "\n");
