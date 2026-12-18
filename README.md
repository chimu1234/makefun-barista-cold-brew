# 3-Minute Barista Cold Brew, Sweet Not Bitter in Grams

[![Bounty](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![Rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/chimu1234/makefun-barista-cold-brew/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![Reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/chimu1234/makefun-barista-cold-brew/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

Entry for the make.fun bounty [The 3-Minute Barista Cold Brew Concentrate Formula](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f): one home cold brew concentrate recipe in at most 180 characters, with exact grams, a grind cue, steep time, dilution ratio and an anti-bitterness secret.

> 3-Minute Barista Cold Brew: 100g breadcrumb-coarse coffee + 800g cold water (1:8) in jar, stir 10s, fridge 16h. Filter, never squeeze. Dilute 1:1 over ice. No paper? Cloth.

Facts: $2 bounty, 10 places, free entry (no entry fee in the official kit). Gate: `/output/entry.txt`, UTF-8, 1–180 characters (this entry is 172 characters). Ratio arithmetic: 100g coffee to 800g water is 1:8; diluted 1:1 it lands at 1:16 in the cup. Deadline: December 20, 2026, 04:34 Beijing time.

## Run

```sh
MAKEFUN_OUTPUT_DIR=output node --experimental-strip-types main.ts
```

Writes `entry.txt` (single line) to `$MAKEFUN_OUTPUT_DIR` or `/output`, with gate-length and required-parts guards and verify-after-write. A read-only output directory exits 0. Candidate drafting and scoring are in `candidates.md`.

## License

MIT
