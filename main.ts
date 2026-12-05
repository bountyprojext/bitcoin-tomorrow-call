// bitcoin-tomorrow-call — one number, one reason.
//
// The call is anchored to a calendar collision, not a bounce thesis:
// in the final hour before the 7 Dec 00:00 UTC daily close, CME crypto
// futures reopen after the weekend halt (23:00 UTC) and Tokyo opens
// its Monday session (09:00 JST) in the same minute the weekly
// candle prints. Three clocks, one thin Sunday book.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Exactly one exact price appears in the text; every other detail is
// a time, a weekday, or a percentage, so the call stays unambiguous.
const CALL = [
  "$43,867 — Binance BTC/USDT close, 7 Dec 00:00 UTC:",
  "CME futures reopen at 23:00 UTC into the weekend gap,",
  "Tokyo opens Monday 09:00 as the weekly candle prints,",
  "and that stacked hour bids a thin Sunday book up",
  "from Saturday's 16% flush.",
].join(" ");

// Gate from RULES.txt: UTF-8 text, 1–280 characters, not only
// whitespace. Fail loudly here rather than ship an invalid entry.
function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry length ${chars} outside 1..280`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  const prices = text.match(/\$\d[\d,]*/g) ?? [];
  if (prices.length !== 1) {
    throw new Error(`expected exactly one price, found ${prices.length}`);
  }
}

function main(): void {
  assertGate(CALL);
  const target = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, CALL + "\n", "utf8");
  console.log(`wrote ${[...CALL].length} chars to ${target}`);
}

main();
