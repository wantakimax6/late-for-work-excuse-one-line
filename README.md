# One Line Only: The Late-for-Work Excuse Contest

[![make.fun · u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/wantakimax6/late-for-work-excuse-one-line/rank.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/wantakimax6/late-for-work-excuse-one-line/reward.svg)](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40?utm_source=github&utm_medium=readme&utm_campaign=u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![repo](https://img.shields.io/badge/repo-wantakimax6%2Flate--for--work--excuse--one--line-blue)](https://github.com/wantakimax6/late-for-work-excuse-one-line)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

**One Line Only: The Late-for-Work Excuse Contest** is an entry for the
[make.fun bounty **One Line Only: The Late-for-Work Excuse Contest**](https://make.fun/bounty/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
— one line, at most 120 characters: the funniest excuse for being late
to work.

The excuse:

> Sorry I'm late — my calendar booked a meeting with myself at 8:30, and declining would have hurt my feelings.

My own calendar invited me to a meeting with myself, and I couldn't
decline without hurting my feelings — a straight-faced office-life
absurdity, delivered as if to the boss at the door, with one concrete
detail (8:30) that sells it. No traffic, no alarm clock, no flat tyre,
and none of the toddler / smart-fridge / lift / goose angles the
published field is already crowded with.

## How it works

`main.ts` writes that excuse to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(109 characters — inside the bounty gate of 1 to 120 characters) and
checks the length and the single-line rule itself before writing, so
an over-long or multi-line excuse can never reach the judge.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

No dependencies, no network, no input data. Runs on Node 22.
