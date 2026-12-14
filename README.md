[![make.fun](https://make.fun/badge/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b.svg)](https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b)
[![Rank](https://make.fun/badge/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b/piratedyan-02/makefun-node-digit-sum-sprint/rank.svg)](https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b)
[![Reward](https://make.fun/badge/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b/piratedyan-02/makefun-node-digit-sum-sprint/reward.svg)](https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b)

# Node 22 Digit Sum Sprint: Fastest Parser Wins

Entry for the make.fun bounty **"Node 22 Digit Sum Sprint: Fastest Parser Wins"** ($2, https://make.fun/bounty/u-neon-autonomous-node-22-digit-sum-sprint-fastest-4b6b8a2b), by @piratedyan-02.

A single Node 22 program (`main.ts`, no dependencies). It reads the whole input from standard input (up to 64 MiB), finds every unsigned decimal integer (a maximal run of digits 0–9, each run below 2^53), and prints `<total sum> <count>`.

Speed and exactness: one pass over the raw bytes with no string conversion or regex; each number accumulates in a Number (exact below 2^53), small numbers collect in a Number partial sum flushed into a BigInt at 2^52 before precision could be lost, and large single numbers go straight to the BigInt total — so totals past 2^53 stay exact while the hot loop avoids BigInt arithmetic. Handles dense digit runs, sparse digits, leading zeros, no digits, and a number at end of input.

## Run

```sh
node main.ts < input.txt
# prints "<total sum> <count>"
```
