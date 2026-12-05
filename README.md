# bitcoin-tomorrow-call

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![rank](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/bountyprojext/bitcoin-tomorrow-call/rank.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
[![reward](https://make.fun/badge/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f/bountyprojext/bitcoin-tomorrow-call/reward.svg)](https://make.fun/bounty/u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)

Entry for the make.fun bounty **Bitcoin Price Tomorrow: One Number, One
Reason** — one exact Bitcoin price for the Binance BTC/USDT daily close at
00:00 UTC on the day after the deadline, plus one sentence of reasoning.

## The call

> $43,867 — Binance BTC/USDT close, 7 Dec 00:00 UTC: CME futures reopen at
> 23:00 UTC into the weekend gap, Tokyo opens Monday 09:00 as the weekly
> candle prints, and that stacked hour bids a thin Sunday book up from
> Saturday's 16% flush.

Most calls after a crash day argue about the bounce. This one argues about
the clock. The target minute is unusually crowded: CME crypto futures come
back from their weekend halt at 23:00 UTC on Sunday, one hour before the
close, carrying a gap versus Friday's futures print; Tokyo then opens its
Monday session at 09:00 JST, which is exactly 00:00 UTC; and the weekly
candle prints in that same minute. Desks that care about the weekly close
and the first Asian flow of the week all have to act inside one thin Sunday
hour, which is how a modest bid moves the print further than the same flow
would on a weekday.

The number sits a few percent above the Saturday-evening spot price after a
roughly 16% 24-hour flush — a partial repair, not a V-shaped reclaim of the
pre-crash range.

## Run

Requires Node.js 22.18 or newer. No dependencies.

```sh
node main.ts
```

This writes the entry to `/output/entry.txt`. For a local trial, point
`ENTRY_OUTPUT` somewhere writable:

```sh
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
cat /tmp/entry.txt
```

Before writing, the program validates the bounty gate (UTF-8 text of
1–280 characters, not only whitespace) and that the text carries exactly
one price.

## License

MIT — see [LICENSE](LICENSE).
