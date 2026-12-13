# Your Wallet's One-Line Yelp Review of Your Spending

[![make.fun](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/mlakumlakucom-max/wallet-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/mlakumlakucom-max/wallet-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd): a single-line, Yelp-style review by a tired wallet rating its owner.

## Entry

> ★☆☆☆☆ Emptied at 2 a.m. for a glow-in-the-dark toilet seat, billed $14/mo for a meditation app unopened since March, stuffed with lint and receipts — then he calls ME 'bad with money.'

## Run

Requires Node.js 22+ (native TypeScript support).

```sh
node main.ts
cat out/entry.txt
```

The program validates that the line is a single line of at most 199 characters and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `./out/entry.txt`).
