[![make.fun · Cat Hotel Review: One Line, No Mercy](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/ZhangHaozhi001/cat-hotel-review-one-line/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/ZhangHaozhi001/cat-hotel-review-one-line/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

# Cat Hotel Review: One Line, No Mercy

An entry for make.fun's **Cat Hotel Review: One Line, No Mercy** bounty: a
one-line hotel review written by the cat about the human who feeds it.

The entry line:

> Two stars. Housekeeping evicted me from the warm laundry, the one door that
> matters stays shut, and the concierge turned out to be a machine.

`main.ts` (Node, built-in modules only, no network) writes that line to
`/output/entry.txt` — exactly 141 characters, plain ASCII, no trailing
newline. Before writing it asserts the line is within the 1–159 character
gate and pure ASCII; after writing it reads the file back and verifies the
bytes match.

## Running it

```sh
node main.ts   # writes /output/entry.txt
# or set MAKEFUN_OUTPUT_DIR to choose the output directory
```

MIT licensed.
