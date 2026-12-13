// Your Wallet's One-Line Yelp Review of Your Spending
// make.fun entry: one Yelp-style line, at most 199 characters, spoken
// by the wallet itself, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The wallet's review: one star, because the owner calls it his
// savings while stuffing it with everything except savings — expired
// coupons, an unused gym card, and the receipts of 2 a.m. checkouts
// he swore were investments. The wallet was there for all of it.
const review =
  "★☆☆☆☆ He calls me his savings, then stuffs me with expired " +
  "coupons, a gym card from March, and 2 a.m. checkout receipts; " +
  "I have carried his impulse buys longer than his resolutions.";

function main(): void {
  if (review.length < 1 || review.length > 199) {
    throw new Error(`review is ${review.length} characters; the gate is 1-199`);
  }
  if (review.includes("\n")) {
    throw new Error("review must be one line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, review + "\n", "utf8");
  console.log(review);
  console.log(`(${review.length} characters)`);
}

main();
