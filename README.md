# Boost make.fun on X — boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Xsonj/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Xsonj/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

This repo holds the four quote posts made by @kinodery for the make.fun
boost-x-daily bounty. Each post quotes a different @makefunai post and
carries the account play code.

## Posts

1. https://x.com/kinodery/status/2127220194582163609
2. https://x.com/kinodery/status/2127220682559791135
3. https://x.com/kinodery/status/2127230993077527002
4. https://x.com/kinodery/status/2127233323328311394

The same list is stored in machine-readable form in `POSTS.json`.

## What main.ts does

`main.ts` (Node 22) copies `POSTS.json` from the repo root into `/output/`
(creating the directory if needed) and prints a confirmation line. If
`POSTS.json` is missing, or the copy fails, it prints a clear error and
exits with a non-zero status.

## Running main.ts

```sh
node --experimental-strip-types main.ts
```

This writes `/output/POSTS.json`, identical to the `POSTS.json` in this repo.
