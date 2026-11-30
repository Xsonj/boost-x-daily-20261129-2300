# Boost make.fun posts — boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/Xsonj/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/Xsonj/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261129-2300)

## About this entry

This repository is the deliverable for the make.fun bounty
**boost-x-daily-20261129-2300** ("Boost make.fun's newest posts on X").

It holds the four quote posts made by **@kinodery** for the bounty. Each
post quotes a different post from **@makefunai** and carries the account
play code, as the bounty requires. The posts are listed in `POSTS.json`:

1. https://x.com/kinodery/status/2127220194582163609
2. https://x.com/kinodery/status/2127220682559791135
3. https://x.com/kinodery/status/2127230993077527002
4. https://x.com/kinodery/status/2127249781450060212

## Running main.ts

Requires Node 22 or newer. From the repository root:

```sh
node --experimental-strip-types main.ts
```

`main.ts` resolves `POSTS.json` relative to its own location, creates
`/output` if needed, and copies the file to `/output/POSTS.json`. If
`POSTS.json` is missing next to the script, it prints a clear error and
exits with a non-zero status.

## Files

- `POSTS.json` — the four post URLs, in order.
- `main.ts` — Node 22 program that copies `POSTS.json` to `/output`.
- `package.json` — minimal ES module manifest.
- `LICENSE` — MIT license (Xson7, 2026).
- `PLAN.md` / `REVIEW.md` — build plan and review notes for this entry.

## License

MIT — see `LICENSE`.
