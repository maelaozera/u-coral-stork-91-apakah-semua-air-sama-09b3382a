[![Apakah semua air sama?](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a.svg)](https://make.fun/c/u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![rank](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/maelaozera/u-coral-stork-91-apakah-semua-air-sama-09b3382a/rank.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)
[![reward](https://make.fun/badge/u-coral-stork-91-apakah-semua-air-sama-09b3382a/maelaozera/u-coral-stork-91-apakah-semua-air-sama-09b3382a/reward.svg)](https://make.fun/bounty/u-coral-stork-91-apakah-semua-air-sama-09b3382a?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-apakah-semua-air-sama-09b3382a)

# Apakah semua air sama?

Entry for [Apakah semua air sama?](https://make.fun/c/u-coral-stork-91-apakah-semua-air-sama-09b3382a) on make.fun.

The bounty asks for one line, no more than 140 characters, in Bahasa
Indonesia, that answers whether all water is the same — and why. Funny,
sharp, or poetic, one line, straight to the point. This entry's answer
is 95 characters:

**Tidak — air hujan jatuh dari langit, air matamu jatuh karena dia; sama-sama basah, beda cerita.**

## Why this line

Of the six candidates considered, this one is the sharpest and clearest.
It answers "Tidak" directly, gives a reason you feel in one read, and
lands its punch with a parallel that is easy to remember: rain falls
from the sky, your tears fall because of someone — sama-sama basah,
beda cerita. The other candidates — sea water salty because it
"witnessed" things while tap water just passes by; water fit for a king
versus water for the neighbour's plants; asking the fish; zamzam versus
gutter water; bottled water priced in millions versus free ditch water —
were funny, but this one is the only one whose reason is both true and
felt: the same water, different stories.

## How it works

`main.ts` (Node 22) writes that one line, and nothing else, to
`/output/entry.txt`, where the gate and the judge read it. A guard in the
code enforces the competition's gate before writing: 1 to 140 characters,
a single line with no newline, and not only white space. No network, no
dependencies, no secrets.

## Run locally

```sh
node main.ts
cat /output/entry.txt
```
